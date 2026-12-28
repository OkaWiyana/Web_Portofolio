import { useLanguage } from "../context/LanguageContext";

export default function Maintenance() {
  const { t } = useLanguage();
  const contactEmail =
    import.meta.env.VITE_CONTACT_EMAIL || "gungwiyana@gmail.com";

  const maintenanceMessage =
    import.meta.env.VITE_MAINTENANCE_MESSAGE || t("maintenance.defaultMessage");

  return (
    <main className="min-h-dvh bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark flex items-center justify-center p-6 font-sans">
      <div className="max-w-lg w-full border border-rule dark:border-rule-dark border-t-2 border-t-accent-fill dark:border-t-accent-fill-dark bg-surface dark:bg-surface-dark rounded-2xl p-8 sm:p-10">
        <p className="text-xs font-mono text-muted-surface dark:text-muted-dark pb-4 mb-6 border-b border-rule dark:border-rule-dark">
          {t("maintenance.notice")}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink dark:text-ink-dark mb-4">
          {t("maintenance.title")}
        </h1>
        <p className="text-muted-surface dark:text-muted-dark text-base leading-relaxed mb-8">
          {maintenanceMessage}
        </p>

        <div className="pt-6 border-t border-rule dark:border-rule-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <a
            href={`mailto:${contactEmail}`}
            className="min-h-[44px] inline-flex items-center justify-center px-5 rounded-lg bg-accent-fill dark:bg-accent-fill-dark text-white font-semibold text-sm hover:bg-accent-fill-hover dark:hover:bg-accent-fill-dark-hover transition-colors"
          >
            {t("maintenance.sendEmail")}
          </a>
          <a
            href="https://github.com/OkaWiyana"
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-lg border border-control-border dark:border-control-border-dark text-ink dark:text-ink-dark hover:border-accent dark:hover:border-accent-dark hover:text-accent dark:hover:text-accent-dark text-sm font-medium transition-colors"
          >
            <i className="ri-github-fill text-base" aria-hidden="true"></i>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </main>
  );
}
