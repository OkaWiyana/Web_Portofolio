import { useEffect, useState } from "react";
import localHome from "../content/home/index.json";

const localExperience = Object.values(
  import.meta.glob("../content/experience/*.json", { eager: true }),
)
  .map((mod) => mod.default || mod)
  .sort((a, b) => a.order - b.order);

const localProjects = Object.values(
  import.meta.glob("../content/projects/*.json", { eager: true }),
).map((mod) => mod.default || mod);

const localSkills = Object.values(
  import.meta.glob("../content/skills/*.json", { eager: true }),
).map((mod) => mod.default || mod);

const LOCAL_DATA = {
  home: localHome,
  experience: localExperience,
  projects: localProjects,
  skills: localSkills,
};

const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID;
const DATASET = import.meta.env.VITE_SANITY_DATASET || "production";
const API_VERSION = "2026-02-01";

// Serve crisp WebP from Sanity CDN without upscaling or mushy text compression.
export function optimizeSanityImage(url, width, quality = 92) {
  if (!url || !/^https:\/\/cdn\.sanity\.io\//.test(url)) return url;
  const sep = url.includes("?") ? "&" : "?";
  const w = width ? `&w=${width}&fit=max` : "";
  return `${url}${sep}fm=webp&q=${quality}${w}`;
}

export function resolveImage(src, folder, width, quality) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return optimizeSanityImage(src, width, quality);
  return `/images/${folder}/${src}`;
}

const PORTFOLIO_QUERY = `{
  "home": *[_type == "home" && _id == "home"][0]{
    email,
    heroText,
    roles,
    "heroImage": heroImage.asset->url,
    "aboutImage": aboutImage.asset->url
  },
  "projects": *[_type == "project"] | order(order asc, _createdAt asc){
    _id,
    order,
    "slug": slug.current,
    title,
    description,
    problem,
    features,
    impact,
    "image": image.asset->url,
    "gallery": gallery[]{
      _key,
      "src": image.asset->url,
      caption
    },
    tech,
    github,
    demo,
    download,
    downloadLabel
  },
  "experience": *[_type == "experience"] | order(order asc){
    _id,
    order,
    role,
    company,
    employmentType,
    period,
    location,
    workType,
    description,
    skills,
    isCurrent
  },
  "skills": *[_type == "skill"] | order(name asc){
    _id,
    name,
    "icon": icon.asset->url,
    "iconLight": iconLight.asset->url
  }
}`;

let cachedData = null;
let inflightPromise = null;

function mergeWithFallback(result) {
  if (!result) return LOCAL_DATA;
  const home = result.home
    ? {
        ...LOCAL_DATA.home,
        ...Object.fromEntries(
          Object.entries(result.home).filter(([, v]) => v != null && v !== ""),
        ),
      }
    : LOCAL_DATA.home;

  return {
    home,
    projects:
      Array.isArray(result.projects) && result.projects.length > 0
        ? result.projects.filter((p) => p.slug)
        : LOCAL_DATA.projects,
    experience:
      Array.isArray(result.experience) && result.experience.length > 0
        ? result.experience
        : LOCAL_DATA.experience,
    skills:
      Array.isArray(result.skills) && result.skills.length > 0
        ? result.skills
        : LOCAL_DATA.skills,
  };
}

async function fetchPortfolioFromSanity() {
  if (!PROJECT_ID) return LOCAL_DATA;
  if (cachedData) return cachedData;
  if (inflightPromise) return inflightPromise;

  const url = `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${encodeURIComponent(
    DATASET,
  )}?query=${encodeURIComponent(PORTFOLIO_QUERY)}`;

  inflightPromise = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error(`Sanity fetch failed (${res.status})`);
      const json = await res.json();
      cachedData = mergeWithFallback(json.result);
      return cachedData;
    })
    .catch((err) => {
      console.warn("Falling back to local portfolio JSON:", err.message);
      return LOCAL_DATA;
    })
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function usePortfolioData() {
  const [data, setData] = useState(() => cachedData || LOCAL_DATA);

  useEffect(() => {
    if (!PROJECT_ID || cachedData) return;
    let active = true;
    fetchPortfolioFromSanity().then((next) => {
      if (active) setData(next);
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
}
