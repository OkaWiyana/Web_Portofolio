import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

// Import all project JSONs
const projectModules = import.meta.glob("../content/projects/*.json", {
  eager: true,
});
const allProjects = Object.values(projectModules).map(
  (mod) => mod.default || mod,
);

const resolveProjectImage = (src) =>
  /^https?:\/\//.test(src) ? src : `/images/projects/${src}`;

const ProjectDetail = () => {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const [lightbox, setLightbox] = useState(null);
  const project = allProjects.find((p) => p.slug === slug);
  const gallery = Array.isArray(project?.gallery) ? project.gallery : [];
  const activeIndex = lightbox?.slug === slug ? lightbox.index : null;
  const setActiveIndex = (value) => {
    setLightbox((prev) => {
      const cur = prev?.slug === slug ? prev.index : null;
      const next = typeof value === "function" ? value(cur) : value;
      return next === null ? null : { slug, index: next };
    });
  };
  const title = project ? pick(project.title) : "";

  // Scroll to top on mount and set dynamic SEO page title
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (project) {
      document.title = `${title} | Oka Wiyana Portfolio`;
    } else {
      document.title = "Project Not Found | Oka Wiyana";
    }
    return () => {
      document.title =
        "Oka Wiyana (I Gusti Lanang Oka Wiyana) | Web Developer & Software Engineer";
    };
  }, [slug, project, title]);

  // Keyboard navigation for gallery lightbox
  useEffect(() => {
    if (activeIndex === null || gallery.length === 0) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) => ({
          slug,
          index: ((prev?.index ?? 0) + 1) % gallery.length,
        }));
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) => ({
          slug,
          index: ((prev?.index ?? 0) - 1 + gallery.length) % gallery.length,
        }));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, gallery.length, slug]);

  if (!project) {
    return (
      <main className="min-h-dvh bg-paper dark:bg-paper-dark flex items-center justify-center px-5 sm:px-8 pt-24 pb-16">
        <div className="max-w-md w-full border border-rule dark:border-rule-dark border-t-2 border-t-accent-fill dark:border-t-accent-fill-dark bg-surface dark:bg-surface-dark rounded-2xl p-8">
          <p className="font-mono text-xs text-accent dark:text-accent-dark mb-3">
            404
          </p>
          <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-3">
            {t("detail.notFoundTitle")}
          </h1>
          <p className="text-sm text-muted-surface dark:text-muted-dark leading-relaxed mb-6">
            {t("detail.notFoundBody")}{" "}
            <code className="font-mono text-ink dark:text-ink-dark">
              {slug}
            </code>
            .
          </p>
          <Link
            to="/#projects"
            className="min-h-[44px] inline-flex items-center px-5 rounded-lg bg-accent-fill dark:bg-accent-fill-dark text-white font-semibold text-sm hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover transition-colors"
          >
            {t("detail.backToProjects")}
          </Link>
        </div>
      </main>
    );
  }

  const hasGithub = project.github && project.github !== "#";
  const features = pick(project.features);
  const activeItem = activeIndex !== null ? gallery[activeIndex] : null;

  return (
    <main className="bg-paper dark:bg-paper-dark pt-24 pb-16 sm:pt-28 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-5 sm:px-8"
      >
        {/* Header */}
        <header className="pb-8 mb-8 border-b border-rule dark:border-rule-dark">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted dark:text-muted-dark mb-4"
          >
            <Link
              to="/"
              className="hover:text-accent dark:hover:text-accent-dark transition-colors"
            >
              {t("detail.breadcrumbHome")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/#projects"
              className="hover:text-accent dark:hover:text-accent-dark transition-colors"
            >
              {t("detail.breadcrumbProjects")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-accent dark:text-accent-dark">
              {project.slug}
            </span>
          </nav>

          <h1 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink dark:text-ink-dark max-w-4xl">
            {title}
          </h1>
        </header>

        {/* Lead Project Image */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark p-3 sm:p-5 max-h-[560px] w-full flex items-center justify-center">
          {project.image ? (
            <img
              src={resolveProjectImage(project.image)}
              alt={title}
              className="w-full max-h-[520px] object-contain rounded-xl"
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center text-muted dark:text-muted-dark text-sm">
              {t("detail.noPreview")}
            </div>
          )}
        </div>

        {/* Body & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                {t("detail.about")}
              </h2>
              <p className="text-base sm:text-lg text-muted dark:text-muted-dark leading-[1.7] whitespace-pre-line">
                {pick(project.description)}
              </p>
            </section>

            {/* Optional Screenshot Gallery (ready for CMS uploads) */}
            {gallery.length > 0 && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-2">
                  {t("detail.gallery")}
                </h2>
                <p className="text-xs text-muted dark:text-muted-dark mb-5">
                  {t("detail.galleryHint")}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gallery.map((item, i) => {
                    const src = typeof item === "string" ? item : item.src;
                    const caption =
                      typeof item === "string" ? "" : pick(item.caption);
                    return (
                      <button
                        key={`${src}-${i}`}
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        aria-label={t("detail.galleryOpen", {
                          index: i + 1,
                          total: gallery.length,
                        })}
                        className="group text-left rounded-xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark p-2 hover:border-accent dark:hover:border-accent-dark transition-colors"
                      >
                        <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-paper dark:bg-paper-dark flex items-center justify-center">
                          <img
                            src={resolveProjectImage(src)}
                            alt={caption || `${title} ${i + 1}`}
                            loading="lazy"
                            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        {caption && (
                          <p className="mt-2 px-1 text-xs text-muted dark:text-muted-dark leading-snug">
                            {caption}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {project.problem && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-3">
                  {t("detail.problem")}
                </h2>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {pick(project.problem)}
                </p>
              </section>
            )}

            {Array.isArray(features) && features.length > 0 && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                  {t("detail.features")}
                </h2>
                <ul className="space-y-3">
                  {features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed"
                    >
                      <span className="font-mono text-xs text-accent dark:text-accent-dark mt-1 flex-shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.impact && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-3">
                  {t("detail.impact")}
                </h2>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {pick(project.impact)}
                </p>
              </section>
            )}

            {project.tech && project.tech.length > 0 && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                  {t("detail.tech")}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-md bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark text-xs font-medium text-ink dark:text-ink-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Resources & Access */}
            <section className="pt-8 border-t border-rule dark:border-rule-dark">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                {t("detail.links")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {hasGithub ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[60px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-control-border dark:border-control-border-dark bg-paper dark:bg-paper-dark hover:border-accent dark:hover:border-accent-dark hover:bg-surface dark:hover:bg-surface-dark transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <i
                        className="ri-github-fill text-xl text-ink dark:text-ink-dark"
                        aria-hidden="true"
                      ></i>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-ink dark:text-ink-dark">
                          {t("detail.viewGithub")}
                        </p>
                        <p className="text-xs text-muted dark:text-muted-dark truncate">
                          {t("detail.githubSub")}
                        </p>
                      </div>
                    </div>
                    <i
                      className="ri-external-link-line text-muted dark:text-muted-dark flex-shrink-0"
                      aria-hidden="true"
                    ></i>
                  </a>
                ) : (
                  <div className="min-h-[60px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark">
                    <div className="flex items-center gap-3 min-w-0">
                      <i
                        className="ri-lock-line text-lg text-muted-surface dark:text-muted-dark"
                        aria-hidden="true"
                      ></i>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-ink dark:text-ink-dark">
                          {t("detail.privateRepo")}
                        </p>
                        <p className="text-xs text-muted-surface dark:text-muted-dark">
                          {t("detail.privateRepoSub")}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {project.download && (
                  <a
                    href={project.download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[60px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-accent-fill dark:bg-accent-fill-dark text-white hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <i
                        className="ri-download-2-line text-xl"
                        aria-hidden="true"
                      ></i>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm">
                          {t("detail.downloadApp")}
                        </p>
                        <p className="text-xs opacity-85 truncate">
                          {pick(project.downloadLabel) ||
                            t("detail.downloadDefaultSub")}
                        </p>
                      </div>
                    </div>
                    <i
                      className="ri-external-link-line flex-shrink-0"
                      aria-hidden="true"
                    ></i>
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[60px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-accent-fill dark:bg-accent-fill-dark text-white hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <i
                        className="ri-external-link-line text-xl"
                        aria-hidden="true"
                      ></i>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm">
                          {t("detail.openDemo")}
                        </p>
                        <p className="text-xs opacity-85 truncate">
                          {t("detail.openDemoSub")}
                        </p>
                      </div>
                    </div>
                  </a>
                )}
              </div>
            </section>

            <div className="pt-8 border-t border-rule dark:border-rule-dark">
              <Link
                to="/#projects"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-lg border border-control-border dark:border-control-border-dark text-sm font-medium text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark hover:bg-surface dark:hover:bg-surface-dark transition-colors"
              >
                <i className="ri-arrow-left-line" aria-hidden="true"></i>
                <span>{t("detail.backToList")}</span>
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark pb-4 border-b border-rule dark:border-rule-dark">
                {t("detail.otherProjects")}
              </h2>

              <div className="divide-y divide-rule dark:divide-rule-dark border-b border-rule dark:border-rule-dark">
                {allProjects
                  .filter((p) => p.slug !== project.slug)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      to={`/projects/${other.slug}`}
                      className="flex gap-3.5 py-4 group"
                    >
                      <div className="w-20 aspect-[4/3] rounded-lg overflow-hidden flex-shrink-0 border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark p-1 flex items-center justify-center group-hover:border-accent dark:group-hover:border-accent-dark transition-colors">
                        {other.image ? (
                          <img
                            src={resolveProjectImage(other.image)}
                            alt={pick(other.title)}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[11px] text-muted dark:text-muted-dark">
                            {t("detail.noImg")}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors line-clamp-2 leading-snug mb-1">
                          {pick(other.title)}
                        </p>
                        <p className="text-xs text-muted dark:text-muted-dark line-clamp-2 leading-relaxed">
                          {pick(other.description)}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>

              <Link
                to="/#projects"
                className="mt-5 w-full min-h-[44px] inline-flex items-center justify-center rounded-lg border border-control-border dark:border-control-border-dark text-sm font-medium text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark hover:bg-surface dark:hover:bg-surface-dark transition-colors"
              >
                {t("detail.viewAll")}
              </Link>
            </div>
          </aside>
        </div>
      </motion.div>

      {/* Gallery Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("detail.gallery")}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white text-xs font-mono">
              <span>
                {activeIndex + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t("detail.galleryClose")}
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <i className="ri-close-line text-xl" aria-hidden="true"></i>
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + gallery.length) % gallery.length,
                    )
                  }
                  aria-label={t("detail.galleryPrev")}
                  className="absolute left-0 sm:-left-14 w-11 h-11 rounded-lg bg-black/60 sm:bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                >
                  <i
                    className="ri-arrow-left-s-line text-2xl"
                    aria-hidden="true"
                  ></i>
                </button>
              )}

              <img
                src={resolveProjectImage(
                  typeof activeItem === "string" ? activeItem : activeItem.src,
                )}
                alt={
                  (typeof activeItem === "string"
                    ? ""
                    : pick(activeItem.caption)) || `${title} ${activeIndex + 1}`
                }
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg border border-white/15"
              />

              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % gallery.length)
                  }
                  aria-label={t("detail.galleryNext")}
                  className="absolute right-0 sm:-right-14 w-11 h-11 rounded-lg bg-black/60 sm:bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                >
                  <i
                    className="ri-arrow-right-s-line text-2xl"
                    aria-hidden="true"
                  ></i>
                </button>
              )}
            </div>

            {typeof activeItem !== "string" && pick(activeItem.caption) && (
              <p className="text-sm text-white/90 text-center max-w-2xl">
                {pick(activeItem.caption)}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default ProjectDetail;
