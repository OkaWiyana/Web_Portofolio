import { createContext, useContext, useEffect, useState } from "react";
import messages from "../content/i18n.json";

const LanguageContext = createContext(null);

function getInitialLang() {
  if (typeof window === "undefined") return "id";
  const saved = window.localStorage.getItem("lang");
  return saved === "en" || saved === "id" ? saved : "id";
}

function pickLocalized(value, lang) {
  if (value == null) return value;
  if (typeof value === "object" && !Array.isArray(value)) {
    if ("id" in value || "en" in value) {
      return value[lang] ?? value.id ?? value.en ?? "";
    }
  }
  return value;
}

// eslint-disable-next-line react/prop-types
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    window.localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "id" ? "en" : "id"));

  const t = (path, vars) => {
    const keys = path.split(".");
    let cur = messages[lang];
    for (const k of keys) {
      cur = cur?.[k];
    }
    if (typeof cur !== "string") return path;
    if (!vars) return cur;
    return Object.entries(vars).reduce(
      (str, [k, v]) => str.replaceAll(`{${k}}`, String(v)),
      cur,
    );
  };

  const pick = (value) => pickLocalized(value, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
