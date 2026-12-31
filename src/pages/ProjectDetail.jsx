import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { resolveImage, usePortfolioData } from "../lib/sanity";

const ProjectDetail = () => {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const { projects: allProjects } = usePortfolioData();
  const [selected, setSelected] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const project = allProjects.find((p) => p.slug === slug);
  const rawGallery = Array.isArray(project?.gallery) ? project.gallery : [];
  const title = project ? pick(project.title) : "";

  // Combine cover image and gallery screenshots into one unified carousel list.
  const slides = project
    ? [
        ...(project.image
          ? [{ _key: "cover", src: project.image, caption: null }]
          : []),
        ...rawGallery.map((item, i) =>
          typeof item === "string"
            ? { _key: `g-${i}`, src: item, caption: null }
            : {
                _key: item._key || `g-${i}`,
                src: item.src,
                caption: item.caption,
              },
        ),
      ].filter((item) => item.src)
    : [];

  const selectedIndex =
    selected?.slug === slug && selected.index < slides.length
      ? selected.index
      : 0;
  const setSelectedIndex = (next) => {
    setSelected((prev) => {
      const cur = prev?.slug === slug ? prev.index : 0;
      const idx = typeof next === "function" ? next(cur) : next;
      return { slug, index: idx };
    });
  };

  const activeIndex = lightbox?.slug === slug ? lightbox.index : null;
  const setActiveIndex = (value) => {
    setLightbox((prev) => {
      const cur = prev?.slug === slug ? prev.index : null;
      const next = typeof value === "function" ? value(cur) : value;
      return next === null ? null : { slug, index: next };
    });
  };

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

  const nextSlideSrc =
    slides.length > 1
      ? resolveImage(
          slides[(selectedIndex + 1) % slides.length].src,
          "projects",
          1800,
          92,
        )
      : "";
  const prevSlideSrc =
    slides.length > 1
      ? resolveImage(
          slides[(selectedIndex - 1 + slides.length) % slides.length].src,
          "projects",
          1800,
          92,
        )
      : "";

  // Preload adjacent slides so clicking arrows or thumbnails switches instantly.
  useEffect(() => {
    [nextSlideSrc, prevSlideSrc].forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
    });
  }, [nextSlideSrc, prevSlideSrc]);

  // Keyboard navigation for gallery lightbox
  useEffect(() => {
    if (activeIndex === null || slides.length === 0) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) => ({
          slug,
          index: ((prev?.index ?? 0) + 1) % slides.length,
        }));
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) => ({
          slug,
          index: ((prev?.index ?? 0) - 1 + slides.length) % slides.length,
        }));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, slides.length, slug]);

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
  const currentSlide = slides[selectedIndex] || null;
  const currentCaption = currentSlide?.caption ? pick(currentSlide.caption) : "";
  const activeItem = activeIndex !== null ? slides[activeIndex] : null;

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

        {/* Lead Project Image + Frameless Horizontal Thumbnail Strip */}
        <div className="mb-12">
          <div className="relative flex items-center justify-center min-h-[260px] sm:min-h-[380px]">
            {slides.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (prev) => (prev - 1 + slides.length) % slides.length,
                  )
                }
                aria-label={t("detail.galleryPrev")}
                className="flex-shrink-0 mr-2 sm:mr-5 w-11 h-11 rounded-full bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark flex items-center justify-center transition-colors shadow-sm"
              >
                <i
                  className="ri-arrow-left-s-line text-xl"
                  aria-hidden="true"
                ></i>
              </button>
            )}

            <div className="flex-1 flex items-center justify-center min-w-0">
              {currentSlide ? (
                <button
                  type="button"
                  onClick={() => setActiveIndex(selectedIndex)}
                  aria-label={t("detail.galleryOpen", {
                    index: selectedIndex + 1,
                    total: slides.length,
                  })}
                  className="group cursor-zoom-in rounded-2xl overflow-hidden focus-visible:outline-offset-4"
                >
                  <motion.img
                    key={currentSlide._key}
                    initial={{ opacity: 0.4, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    src={resolveImage(currentSlide.src, "projects", 1800, 92)}
                    alt={currentCaption || title}
                    decoding="async"
                    className="block w-auto max-w-full max-h-[340px] sm:max-h-[460px] md:max-h-[520px] rounded-2xl border border-rule dark:border-rule-dark shadow-lg shadow-slate-900/10 dark:shadow-black/40"
                  />
                </button>
              ) : (
                <div className="w-full h-64 rounded-2xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark flex items-center justify-center text-muted dark:text-muted-dark text-sm">
                  {t("detail.noPreview")}
                </div>
              )}
            </div>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev + 1) % slides.length)
                }
                aria-label={t("detail.galleryNext")}
                className="flex-shrink-0 ml-2 sm:ml-5 w-11 h-11 rounded-full bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark flex items-center justify-center transition-colors shadow-sm"
              >
                <i
                  className="ri-arrow-right-s-line text-xl"
                  aria-hidden="true"
                ></i>
              </button>
            )}
          </div>

          {slides.length > 1 && (
            <div className="mt-5 flex flex-col items-center gap-3">
              <div className="flex items-center gap-3 text-xs text-muted dark:text-muted-dark">
                <p className="text-center">
                  {currentCaption || t("detail.galleryHint")}
                </p>
                <span className="font-mono text-[11px] flex-shrink-0">
                  {selectedIndex + 1} / {slides.length}
                </span>
              </div>

              <div
                className="max-w-full flex items-center justify-start sm:justify-center gap-3 overflow-x-auto py-1.5 px-2 snap-x snap-mandatory"
                role="tablist"
                aria-label={t("detail.gallery")}
              >
                {slides.map((slide, i) => {
                  const isActive = i === selectedIndex;
                  const slideCaption = slide.caption ? pick(slide.caption) : "";
                  return (
                    <button
                      key={slide._key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={
                        slideCaption ||
                        t("detail.galleryOpen", {
                          index: i + 1,
                          total: slides.length,
                        })
                      }
                      onClick={() => setSelectedIndex(i)}
                      className={`snap-start flex-shrink-0 h-16 sm:h-20 w-auto rounded-lg overflow-hidden transition-all ${
                        isActive
                          ? "ring-2 ring-accent dark:ring-accent-dark ring-offset-2 ring-offset-paper dark:ring-offset-paper-dark opacity-100"
                          : "opacity-55 hover:opacity-100 border border-rule dark:border-rule-dark"
                      }`}
                    >
                      <img
                        src={resolveImage(slide.src, "projects", 360, 85)}
                        alt={slideCaption || `${title} ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-auto max-w-[160px] object-cover block"
                      />
                    </button>
                  );
                })}
              </div>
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
                            src={resolveImage(other.image, "projects", 320)}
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
                {activeIndex + 1} / {slides.length}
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
              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + slides.length) % slides.length,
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
                src={resolveImage(activeItem.src, "projects", 2200, 95)}
                alt={
                  (activeItem.caption ? pick(activeItem.caption) : "") ||
                  `${title} ${activeIndex + 1}`
                }
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg border border-white/15"
              />

              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % slides.length)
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

            {activeItem.caption && pick(activeItem.caption) && (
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
