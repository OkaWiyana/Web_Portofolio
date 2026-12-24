import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link, useLocation } from "react-router-dom";
import { Turnstile } from "@marsidev/react-turnstile";

// CMS Data Imports
import homeData from "../content/home/index.json";

const experinceModules = import.meta.glob("../content/experience/*.json", {
  eager: true,
});

const experinceData = Object.values(experinceModules)
  .map((mod) => mod.default || mod)
  .sort((a, b) => a.order - b.order);

// Import all project and skill JSONs
const projectModules = import.meta.glob("../content/projects/*.json", {
  eager: true,
});
const projectsData = Object.values(projectModules).map(
  (mod) => mod.default || mod,
);

const skillModules = import.meta.glob("../content/skills/*.json", {
  eager: true,
});
const skillsData = Object.values(skillModules).map((mod) => mod.default || mod);

const reveal = {
  // Keep opacity at 1 so sections jumped past via #anchor links never stay hidden.
  initial: { y: 18 },
  whileInView: { y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const Homepage = () => {
  const { hash } = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const turnstileRef = useRef(null);
  const turnstileSiteKey = import.meta.env.VITE_CLOUDFLARE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const eduData = [
    {
      period: "2022 - 2026",
      school: "Politeknik Negeri Bali",
      degre: "D4 - Teknologi Rekayasa Perangkat Lunak (S.Tr.Kom.)",
      gpa: "IPK 3.97 / 4.00",
      isCurrentOrLatest: true,
    },
    {
      period: "2019 - 2022",
      school: "SMA Negeri 1 Selat",
      degre: "MIPA (Matematika dan IPA)",
      gpa: null,
      isCurrentOrLatest: false,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      return;
    }

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Mohon lengkapi semua kolom inputan.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus("error");
      setErrorMessage("Harap selesaikan verifikasi keamanan terlebih dahulu.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    const targetEmail =
      import.meta.env.VITE_CONTACT_EMAIL ||
      homeData.email ||
      "gungwiyana@gmail.com";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _honey: honeypot,
          turnstileToken,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTurnstileToken("");
        turnstileRef.current?.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.error || "Gagal mengirim pesan. Silakan coba lagi.",
        );
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setStatus("error");
      if (err.name === "AbortError") {
        setErrorMessage(
          `Server tidak merespons. Silakan coba lagi atau kirim langsung ke ${targetEmail}.`,
        );
      } else {
        setErrorMessage("Terjadi kesalahan koneksi. Silakan coba lagi nanti.");
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const roleSequence = homeData.roles
    ? homeData.roles.flatMap((role) => [role, 2200])
    : [];

  const featuredProject = projectsData[0];
  const secondaryProjects = projectsData.slice(1, 3);
  const archiveProjects = projectsData.slice(3);
  const contactEmail =
    import.meta.env.VITE_CONTACT_EMAIL ||
    homeData.email ||
    "gungwiyana@gmail.com";

  return (
    <main id="content" className="bg-paper dark:bg-paper-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section
          id="home"
          className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-rule dark:border-rule-dark"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 lg:gap-12 items-center md:text-start text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7"
            >
              <h1 className="font-display text-[clamp(2.65rem,5.8vw,4.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink dark:text-ink-dark mb-5">
                I Gusti Lanang
                <br />
                Oka Wiyana
              </h1>

              <p className="text-lg sm:text-xl text-ink dark:text-ink-dark font-semibold mb-6 min-h-[1.75em] flex items-center gap-3 justify-center md:justify-start">
                <span
                  className="w-6 h-0.5 bg-accent-fill dark:bg-accent-dark flex-shrink-0 rounded-full hidden md:block"
                  aria-hidden="true"
                />
                {roleSequence.length > 0 && (
                  <TypeAnimation
                    sequence={roleSequence}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="text-accent dark:text-accent-dark"
                  />
                )}
              </p>

              <p className="text-base sm:text-lg text-muted dark:text-muted-dark max-w-xl leading-relaxed mb-9">
                {homeData.heroText ||
                  "Bridging technology, design, and visual arts to create impactful digital products"}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 justify-center md:justify-start">
                <a
                  href="https://drive.usercontent.google.com/download?id=1hHgx6PtQHHck3NFzWYPdFCd0HEjp8dUp"
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 rounded-lg bg-accent-fill dark:bg-accent-fill-dark text-white font-semibold text-sm hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Unduh CV</span>
                  <i
                    className="ri-download-2-line text-base"
                    aria-hidden="true"
                  ></i>
                </a>
                <a
                  href="#projects"
                  className="min-h-[46px] inline-flex items-center px-6 rounded-lg border border-control-border dark:border-control-border-dark text-ink dark:text-ink-dark font-medium text-sm hover:border-accent dark:hover:border-accent-dark hover:bg-surface dark:hover:bg-surface-dark hover:-translate-y-0.5 transition-all duration-200"
                >
                  Lihat Proyek
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:col-span-5 flex justify-center md:justify-end"
            >
              {homeData.heroImage && (
                <div className="relative w-full max-w-[340px] sm:max-w-[360px] md:max-w-[320px] lg:max-w-[400px] aspect-[5/6] pt-5 bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark rounded-2xl overflow-hidden">
                  {/* Static subtle studio tone directly behind portrait */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent dark:from-black/35 pointer-events-none"
                    aria-hidden="true"
                  />
                  <img
                    src={`/images/hero/${homeData.heroImage}`}
                    alt="I Gusti Lanang Oka Wiyana"
                    fetchPriority="high"
                    width="400"
                    height="480"
                    style={{ objectPosition: "49% top" }}
                    className="relative z-10 w-full h-full object-cover"
                  />
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* About */}
        <motion.section
          {...reveal}
          id="about"
          className="py-16 sm:py-20 lg:py-24 border-b border-rule dark:border-rule-dark"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-14 items-center">
            <div className="md:col-span-7 order-1 md:order-2">
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark mb-6">
                Tentang Saya
              </h2>
              <p className="text-muted dark:text-muted-dark text-base sm:text-lg leading-[1.72] max-w-2xl mb-8">
                Saya merupakan lulusan Sarjana Terapan Teknologi Rekayasa
                Perangkat Lunak dari Politeknik Negeri Bali yang memiliki
                antusiasme tinggi terhadap perkembangan dunia teknologi dan AI.
                Sebagai seseorang yang menyukai eksplorasi digital, saya senang
                merancang antarmuka yang intuitif sekaligus membangun sistem
                yang fungsional dan optimal. Di luar dunia koding, saya
                menyalurkan kreativitas melalui hobi fotografi dan menjaga
                keseimbangan energi dengan rutin berlari. Bagi saya, ketelitian
                di jalur lari dan ketajaman lensa kamera membantu saya melihat
                detail-detail kecil yang juga penting dalam menciptakan solusi
                digital yang berdampak.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  {
                    name: "Instagram",
                    label: "Instagram Profile",
                    url: "https://www.instagram.com/wiyana_12",
                  },
                  {
                    name: "Facebook",
                    label: "Facebook Profile",
                    url: "https://web.facebook.com/oka.wiyana.7/",
                  },
                  {
                    name: "TikTok",
                    label: "TikTok Profile",
                    url: "https://www.tiktok.com/@iglow_12",
                  },
                  {
                    name: "LinkedIn",
                    label: "LinkedIn Profile",
                    url: "https://www.linkedin.com/in/okawiyana/",
                  },
                  {
                    name: "GitHub",
                    label: "GitHub Profile",
                    url: "https://github.com/OkaWiyana",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-lg border border-control-border dark:border-control-border-dark flex items-center justify-center text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark hover:text-accent dark:hover:text-accent-dark hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <i
                      className={`ri-${social.name.toLowerCase()}-fill text-lg`}
                      aria-hidden="true"
                    ></i>
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 order-2 md:order-1 flex justify-center md:justify-start">
              {homeData.aboutImage && (
                <div className="relative w-full max-w-[340px] sm:max-w-[360px] md:max-w-[310px] lg:max-w-[390px] aspect-[5/6] pt-5 bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark rounded-2xl overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent dark:from-black/40 pointer-events-none"
                    aria-hidden="true"
                  />
                  <img
                    src={`/images/hero/${homeData.aboutImage}`}
                    alt="Foto Oka Wiyana"
                    loading="lazy"
                    width="390"
                    height="468"
                    style={{ objectPosition: "47% top" }}
                    className="relative z-10 w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Skills (Spaced warm tonal tiles) */}
        <motion.section
          {...reveal}
          id="skills"
          className="py-16 sm:py-20 lg:py-24 border-b border-rule dark:border-rule-dark"
        >
          <div className="mb-10 max-w-xl">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark mb-3">
              Teknologi & Tools
            </h2>
            <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
              Bahasa, framework, dan tools yang biasa saya gunakan.
            </p>
          </div>

          {skillsData.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
              {skillsData.map((skill) => (
                <div
                  key={skill.name}
                  className="last:odd:col-span-2 sm:last:odd:col-span-1 p-4 rounded-xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark flex items-center gap-3 hover:border-accent dark:hover:border-accent-dark hover:-translate-y-0.5 transition-all duration-200"
                >
                  {skill.iconLight ? (
                    <>
                      <img
                        src={`/images/skills/${skill.iconLight}`}
                        alt=""
                        aria-hidden="true"
                        className="w-7 h-7 flex-shrink-0 dark:hidden"
                      />
                      <img
                        src={`/images/skills/${skill.icon}`}
                        alt=""
                        aria-hidden="true"
                        className="w-7 h-7 flex-shrink-0 hidden dark:block"
                      />
                    </>
                  ) : (
                    <img
                      src={`/images/skills/${skill.icon}`}
                      alt=""
                      aria-hidden="true"
                      className={`w-7 h-7 flex-shrink-0 ${
                        skill.icon?.toLowerCase().includes("nextjs")
                          ? "dark:invert"
                          : ""
                      }`}
                    />
                  )}
                  <span className="text-sm font-medium text-ink dark:text-ink-dark truncate">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted dark:text-muted-dark py-6 border-y border-rule dark:border-rule-dark">
              Daftar keahlian belum tersedia saat ini.
            </p>
          )}
        </motion.section>

        {/* Experience (Two-column dossier) */}
        <motion.section
          {...reveal}
          id="experience"
          className="py-16 sm:py-20 lg:py-24 border-b border-rule dark:border-rule-dark"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark mb-4">
                Riwayat Kerja
              </h2>
              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                Pengalaman kerja dan keterlibatan saya pada proyek nyata.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-rule dark:border-rule-dark">
              {experinceData.length > 0 ? (
                experinceData.map((experience, index) => (
                  <article
                    key={`${experience.company}-${index}`}
                    className="py-7 sm:py-8 border-b border-rule dark:border-rule-dark hover:border-b-accent/70 dark:hover:border-b-accent-dark/60 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
                      {experience.isCurrent && (
                        <span
                          className="w-2 h-2 rounded-full bg-accent dark:bg-accent-dark flex-shrink-0"
                          aria-label="Pengalaman saat ini"
                          title="Saat ini"
                        />
                      )}
                      <span className="font-mono text-sm font-medium text-accent dark:text-accent-dark">
                        {experience.period}
                      </span>
                      <span className="text-xs text-muted dark:text-muted-dark">
                        {experience.employmentType}
                      </span>
                      <span className="text-xs text-muted dark:text-muted-dark">
                        {experience.location} ({experience.workType})
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink dark:text-ink-dark leading-snug tracking-[-0.015em]">
                      {experience.role}
                    </h3>
                    <p className="text-sm font-medium text-muted dark:text-muted-dark mt-1">
                      {experience.company}
                    </p>

                    {experience.description && (
                      <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-muted dark:text-muted-dark">
                        {Array.isArray(experience.description) ? (
                          experience.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-accent/80 dark:bg-accent-dark/80 mt-2 flex-shrink-0"
                                aria-hidden="true"
                              />
                              <span className="leading-relaxed">{desc}</span>
                            </li>
                          ))
                        ) : (
                          <li className="leading-relaxed">
                            {experience.description}
                          </li>
                        )}
                      </ul>
                    )}

                    {experience.skills && experience.skills.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 mt-5">
                        {experience.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs px-2.5 py-1 rounded-md bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark text-ink dark:text-ink-dark"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))
              ) : (
                <p className="py-8 text-sm text-muted dark:text-muted-dark border-b border-rule dark:border-rule-dark">
                  Riwayat pengalaman belum tersedia saat ini.
                </p>
              )}
            </div>
          </div>
        </motion.section>

        {/* Education (Compact warm tonal rows) */}
        <motion.section
          {...reveal}
          id="education"
          className="py-16 sm:py-20 border-b border-rule dark:border-rule-dark"
        >
          <div className="mb-8">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark">
              Pendidikan Formal
            </h2>
          </div>

          <div className="space-y-3">
            {eduData.map((item) => (
              <div
                key={item.school}
                className="p-5 sm:p-6 rounded-xl bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center"
              >
                <div className="md:col-span-3 font-mono text-sm text-accent dark:text-accent-dark">
                  {item.period}
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-lg font-semibold text-ink dark:text-ink-dark">
                    {item.school}
                  </h3>
                  <p className="text-sm text-muted-surface dark:text-muted-dark mt-0.5">
                    {item.degre}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  {item.gpa ? (
                    <span className="inline-block font-mono text-xs px-2.5 py-1 rounded-md bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark border border-rule dark:border-rule-dark">
                      {item.gpa}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-surface dark:text-muted-dark">
                      Sekolah Menengah
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects (Featured lead + 2-column pair + 3-column trio) */}
        <motion.section
          {...reveal}
          id="projects"
          className="py-16 sm:py-20 lg:py-24 border-b border-rule dark:border-rule-dark"
        >
          <div className="mb-10 max-w-xl">
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark mb-3">
              Proyek Pilihan
            </h2>
            <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
              Beberapa proyek web, otomasi, dan aplikasi yang pernah saya buat.
            </p>
          </div>

          {projectsData.length > 0 ? (
            <div className="space-y-12">
              {featuredProject && (
                <Link
                  to={`/projects/${featuredProject.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-10 p-4 sm:p-5 rounded-2xl bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark hover:border-accent dark:hover:border-accent-dark hover:-translate-y-1 transition-all duration-300 items-center"
                >
                  <div className="md:col-span-6 lg:col-span-7 overflow-hidden rounded-xl border border-rule dark:border-rule-dark bg-paper dark:bg-paper-dark aspect-[16/10] p-2 sm:p-3 flex items-center justify-center">
                    {featuredProject.image ? (
                      <img
                        src={`/images/projects/${featuredProject.image}`}
                        alt={featuredProject.title}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted dark:text-muted-dark text-sm">
                        Pratinjau tidak tersedia
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-6 lg:col-span-5 px-1 lg:px-2">
                    <span className="font-mono text-xs text-accent dark:text-accent-dark block mb-2">
                      01
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors leading-tight mb-4">
                      {featuredProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-surface dark:text-muted-dark leading-relaxed line-clamp-4 mb-5">
                      {featuredProject.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent dark:text-accent-dark underline underline-offset-4">
                      Lihat detail
                    </span>
                  </div>
                </Link>
              )}

              {secondaryProjects.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
                  {secondaryProjects.map((project, index) => (
                    <Link
                      key={project.slug}
                      to={`/projects/${project.slug}`}
                      className="group flex flex-col h-full p-4 rounded-2xl bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark hover:border-accent dark:hover:border-accent-dark hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="overflow-hidden rounded-xl border border-rule dark:border-rule-dark bg-paper dark:bg-paper-dark aspect-[16/10] p-2 sm:p-3 mb-5 flex items-center justify-center">
                        {project.image ? (
                          <img
                            src={`/images/projects/${project.image}`}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted dark:text-muted-dark text-sm">
                            Pratinjau tidak tersedia
                          </div>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col px-1">
                        <span className="font-mono text-xs text-accent dark:text-accent-dark mb-1.5">
                          {String(index + 2).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors leading-snug mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-surface dark:text-muted-dark leading-relaxed line-clamp-3 mb-4 flex-1">
                          {project.description}
                        </p>
                        <span className="text-sm font-medium text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark underline underline-offset-4 transition-colors">
                          Lihat detail
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {archiveProjects.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {archiveProjects.map((project, index) => (
                    <Link
                      key={project.slug}
                      to={`/projects/${project.slug}`}
                      className="group flex flex-col h-full p-4 rounded-2xl bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark hover:border-accent dark:hover:border-accent-dark hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="overflow-hidden rounded-xl border border-rule dark:border-rule-dark bg-paper dark:bg-paper-dark aspect-[16/10] p-2 mb-4 flex items-center justify-center">
                        {project.image ? (
                          <img
                            src={`/images/projects/${project.image}`}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted dark:text-muted-dark text-sm">
                            Pratinjau tidak tersedia
                          </div>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col px-0.5">
                        <span className="font-mono text-xs text-accent dark:text-accent-dark mb-1.5">
                          {String(index + 4).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors leading-snug mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-surface dark:text-muted-dark leading-relaxed line-clamp-3 mb-4 flex-1">
                          {project.description}
                        </p>
                        <span className="text-sm font-medium text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark underline underline-offset-4 transition-colors">
                          Lihat detail
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted dark:text-muted-dark py-8 border-y border-rule dark:border-rule-dark">
              Belum ada proyek yang ditampilkan saat ini.
            </p>
          )}
        </motion.section>

        {/* Contact (Editorial split) */}
        <motion.section
          {...reveal}
          id="contact"
          className="py-16 sm:py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-14 items-start text-center md:text-start">
            <div className="md:col-span-5">
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink dark:text-ink-dark mb-4">
                Hubungi Saya
              </h2>
              <p className="text-base text-muted dark:text-muted-dark leading-relaxed mb-6">
                Kirim pesan langsung melalui formulir di samping atau lewat
                email untuk berdiskusi seputar proyek, teknis, atau kolaborasi.
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center min-h-[44px] font-mono text-sm text-accent dark:text-accent-dark underline underline-offset-4 hover:text-accent-hover dark:hover:text-accent-dark-hover transition-colors break-all"
              >
                {contactEmail}
              </a>
            </div>

            <div className="md:col-span-7 bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark border-t-2 border-t-accent-fill dark:border-t-accent-fill-dark rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === "success" && (
                  <div
                    role="status"
                    className="p-4 rounded-lg bg-[#ECFDF3] dark:bg-[#14261B] border border-[#BBF7D0] dark:border-[#1E462D] text-[#166534] dark:text-[#86EFAC] text-sm"
                  >
                    <p className="font-semibold">Pesan berhasil terkirim.</p>
                    <p className="mt-0.5 text-xs">
                      Terima kasih telah menghubungi saya. Pesan Anda sudah
                      diteruskan ke email.
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-[#FEF2F2] dark:bg-[#2C1414] border border-[#FECACA] dark:border-[#5B2121] text-[#991B1B] dark:text-[#FCA5A5] text-sm"
                  >
                    <p className="font-semibold">Gagal mengirim pesan</p>
                    <p className="mt-0.5 text-xs">{errorMessage}</p>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-ink dark:text-ink-dark mb-1.5 text-sm font-medium"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className="w-full min-h-[44px] bg-paper dark:bg-paper-dark border border-control-border dark:border-control-border-dark rounded-lg px-3.5 py-2.5 text-ink dark:text-ink-dark placeholder:text-muted/70 dark:placeholder:text-muted-dark/70 text-sm transition-colors"
                    placeholder="Nama lengkap Anda"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-ink dark:text-ink-dark mb-1.5 text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className="w-full min-h-[44px] bg-paper dark:bg-paper-dark border border-control-border dark:border-control-border-dark rounded-lg px-3.5 py-2.5 text-ink dark:text-ink-dark placeholder:text-muted/70 dark:placeholder:text-muted-dark/70 text-sm transition-colors"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-ink dark:text-ink-dark mb-1.5 text-sm font-medium"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-paper dark:bg-paper-dark border border-control-border dark:border-control-border-dark rounded-lg px-3.5 py-2.5 text-ink dark:text-ink-dark placeholder:text-muted/70 dark:placeholder:text-muted-dark/70 text-sm resize-y transition-colors"
                    placeholder="Tuliskan pesan Anda di sini..."
                  ></textarea>
                </div>

                {/* Honeypot Field (hidden from humans to trap spam bots) */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Cloudflare Turnstile */}
                {turnstileSiteKey && (
                  <div className="flex justify-start py-1">
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={turnstileSiteKey}
                      onSuccess={(token) => setTurnstileToken(token)}
                      onExpire={() => setTurnstileToken("")}
                      onError={() => setTurnstileToken("")}
                      options={{
                        theme: "auto",
                        appearance: "always",
                      }}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={
                    status === "loading" ||
                    (Boolean(turnstileSiteKey) && !turnstileToken)
                  }
                  className="w-full sm:w-auto min-h-[46px] px-7 bg-accent-fill dark:bg-accent-fill-dark text-white font-semibold text-sm rounded-lg hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:hover:translate-y-0 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                >
                  {status === "loading" ? (
                    <>
                      <i
                        className="ri-loader-4-line animate-spin text-base"
                        aria-hidden="true"
                      ></i>
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <span>Kirim Pesan</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default Homepage;
