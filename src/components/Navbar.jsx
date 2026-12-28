import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      localStorage.theme = "light";
      document.documentElement.classList.remove("dark");
    } else {
      setTheme("dark");
      localStorage.theme = "dark";
      document.documentElement.classList.add("dark");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { name: t("nav.home"), href: "/#home" },
    { name: t("nav.about"), href: "/#about" },
    { name: t("nav.skills"), href: "/#skills" },
    { name: t("nav.experience"), href: "/#experience" },
    { name: t("nav.projects"), href: "/#projects" },
    { name: t("nav.contact"), href: "/#contact" },
  ];

  return (
    <nav
      aria-label="Primary"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? "nav-surface"
          : "bg-paper dark:bg-paper-dark border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center gap-4">
        <a
          href="/#home"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors min-h-[44px] inline-flex items-center"
        >
          Oka Wiyana
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 min-h-[44px] inline-flex items-center text-sm font-medium text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-2 left-3 right-3 h-px bg-accent dark:bg-accent-dark scale-x-0 origin-left transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("nav.switchLang")}
            className="ml-3 h-11 px-3 rounded-lg border border-control-border dark:border-control-border-dark bg-transparent hover:bg-surface dark:hover:bg-surface-dark hover:border-accent dark:hover:border-accent-dark inline-flex items-center gap-1.5 text-xs font-mono font-medium text-ink dark:text-ink-dark transition-colors"
          >
            <span className={lang === "id" ? "text-accent dark:text-accent-dark font-semibold" : "text-muted dark:text-muted-dark"}>
              ID
            </span>
            <span className="text-rule dark:text-rule-dark" aria-hidden="true">
              /
            </span>
            <span className={lang === "en" ? "text-accent dark:text-accent-dark font-semibold" : "text-muted dark:text-muted-dark"}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="ml-2 w-11 h-11 rounded-lg border border-control-border dark:border-control-border-dark bg-transparent hover:bg-surface dark:hover:bg-surface-dark hover:border-accent dark:hover:border-accent-dark flex items-center justify-center text-ink dark:text-ink-dark transition-colors"
            aria-label={theme === "dark" ? t("nav.toLight") : t("nav.toDark")}
          >
            {theme === "dark" ? (
              <i className="ri-sun-line text-lg" aria-hidden="true"></i>
            ) : (
              <i className="ri-moon-line text-lg" aria-hidden="true"></i>
            )}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("nav.switchLang")}
            className="h-11 px-2.5 rounded-lg border border-control-border dark:border-control-border-dark bg-transparent hover:bg-surface dark:hover:bg-surface-dark inline-flex items-center gap-1 text-xs font-mono font-medium text-ink dark:text-ink-dark transition-colors"
          >
            <span className={lang === "id" ? "text-accent dark:text-accent-dark font-semibold" : "text-muted dark:text-muted-dark"}>
              ID
            </span>
            <span className="text-rule dark:text-rule-dark" aria-hidden="true">
              /
            </span>
            <span className={lang === "en" ? "text-accent dark:text-accent-dark font-semibold" : "text-muted dark:text-muted-dark"}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="w-11 h-11 rounded-lg border border-control-border dark:border-control-border-dark bg-transparent hover:bg-surface dark:hover:bg-surface-dark hover:border-accent dark:hover:border-accent-dark flex items-center justify-center text-ink dark:text-ink-dark transition-colors"
            aria-label={theme === "dark" ? t("nav.toLight") : t("nav.toDark")}
          >
            {theme === "dark" ? (
              <i className="ri-sun-line text-lg" aria-hidden="true"></i>
            ) : (
              <i className="ri-moon-line text-lg" aria-hidden="true"></i>
            )}
          </button>

          <button
            type="button"
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={isOpen}
            className="h-11 px-3 rounded-lg border border-control-border dark:border-control-border-dark bg-transparent hover:bg-surface dark:hover:bg-surface-dark inline-flex items-center gap-2 text-sm font-medium text-ink dark:text-ink-dark transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <i
              className={`text-lg ${isOpen ? "ri-close-line" : "ri-menu-line"}`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-paper dark:bg-paper-dark border-b border-rule dark:border-rule-dark"
          >
            <div className="px-5 sm:px-8 py-3 flex flex-col divide-y divide-rule dark:divide-rule-dark">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="min-h-[48px] flex items-center justify-between text-base font-medium text-ink dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
