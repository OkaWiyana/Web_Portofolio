import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";

// Import all project JSONs
const projectModules = import.meta.glob("../content/projects/*.json", {
  eager: true,
});
const allProjects = Object.values(projectModules).map(
  (mod) => mod.default || mod,
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = allProjects.find((p) => p.slug === slug);

  // Scroll to top on mount and set dynamic SEO page title
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (project) {
      document.title = `${project.title} | Oka Wiyana Portfolio`;
    } else {
      document.title = "Project Not Found | Oka Wiyana";
    }
    return () => {
      document.title =
        "Oka Wiyana (I Gusti Lanang Oka Wiyana) | Web Developer & Software Engineer";
    };
  }, [slug, project]);

  if (!project) {
    return (
      <main className="min-h-dvh bg-paper dark:bg-paper-dark flex items-center justify-center px-5 sm:px-8 pt-24 pb-16">
        <div className="max-w-md w-full border border-rule dark:border-rule-dark border-t-2 border-t-accent-fill dark:border-t-accent-fill-dark bg-surface dark:bg-surface-dark rounded-2xl p-8">
          <p className="font-mono text-xs text-accent dark:text-accent-dark mb-3">
            404
          </p>
          <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-3">
            Proyek tidak ditemukan
          </h1>
          <p className="text-sm text-muted-surface dark:text-muted-dark leading-relaxed mb-6">
            Tidak ada proyek dengan alamat{" "}
            <code className="font-mono text-ink dark:text-ink-dark">
              {slug}
            </code>
            .
          </p>
          <Link
            to="/#projects"
            className="min-h-[44px] inline-flex items-center px-5 rounded-lg bg-accent-fill dark:bg-accent-fill-dark text-white font-semibold text-sm hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover transition-colors"
          >
            Kembali ke Proyek
          </Link>
        </div>
      </main>
    );
  }

  const hasGithub = project.github && project.github !== "#";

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
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/#projects"
              className="hover:text-accent dark:hover:text-accent-dark transition-colors"
            >
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-accent dark:text-accent-dark">
              {project.slug}
            </span>
          </nav>

          <h1 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink dark:text-ink-dark max-w-4xl">
            {project.title}
          </h1>
        </header>

        {/* Lead Project Image */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-rule dark:border-rule-dark bg-surface dark:bg-surface-dark p-3 sm:p-5 max-h-[560px] w-full flex items-center justify-center">
          {project.image ? (
            <img
              src={`/images/projects/${project.image}`}
              alt={project.title}
              className="w-full max-h-[520px] object-contain rounded-xl"
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center text-muted dark:text-muted-dark text-sm">
              Pratinjau proyek belum tersedia
            </div>
          )}
        </div>

        {/* Body & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                Tentang Proyek
              </h2>
              <p className="text-base sm:text-lg text-muted dark:text-muted-dark leading-[1.7] whitespace-pre-line">
                {project.description}
              </p>
            </section>

            {project.problem && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-3">
                  Latar Belakang
                </h2>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {project.problem}
                </p>
              </section>
            )}

            {project.features && project.features.length > 0 && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                  Fitur & Cara Kerja
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature, i) => (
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
                  Dampak & Skala Uji Coba
                </h2>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {project.impact}
                </p>
              </section>
            )}

            {project.tech && project.tech.length > 0 && (
              <section className="pt-8 border-t border-rule dark:border-rule-dark">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                  Teknologi
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-md bg-surface dark:bg-surface-dark border border-rule dark:border-rule-dark text-xs font-medium text-ink dark:text-ink-dark"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Resources & Access */}
            <section className="pt-8 border-t border-rule dark:border-rule-dark">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark mb-4">
                Akses & Tautan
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
                          Lihat di GitHub
                        </p>
                        <p className="text-xs text-muted dark:text-muted-dark truncate">
                          Repositori kode sumber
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
                          Repositori Privat
                        </p>
                        <p className="text-xs text-muted-surface dark:text-muted-dark">
                          Kode sumber tidak dipublikasikan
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
                        <p className="font-semibold text-sm">Unduh Aplikasi</p>
                        <p className="text-xs opacity-85 truncate">
                          {project.downloadLabel || "Versi siap pakai (.exe)"}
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
                        <p className="font-semibold text-sm">Buka Demo</p>
                        <p className="text-xs opacity-85 truncate">
                          Kunjungi aplikasi web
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
                <span>Kembali ke daftar proyek</span>
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink dark:text-ink-dark pb-4 border-b border-rule dark:border-rule-dark">
                Proyek Lainnya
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
                            src={`/images/projects/${other.image}`}
                            alt={other.title}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[11px] text-muted dark:text-muted-dark">
                            No img
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-ink dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors line-clamp-2 leading-snug mb-1">
                          {other.title}
                        </p>
                        <p className="text-xs text-muted dark:text-muted-dark line-clamp-2 leading-relaxed">
                          {other.description}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>

              <Link
                to="/#projects"
                className="mt-5 w-full min-h-[44px] inline-flex items-center justify-center rounded-lg border border-control-border dark:border-control-border-dark text-sm font-medium text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark hover:bg-surface dark:hover:bg-surface-dark transition-colors"
              >
                Lihat Semua Proyek
              </Link>
            </div>
          </aside>
        </div>
      </motion.div>
    </main>
  );
};

export default ProjectDetail;
