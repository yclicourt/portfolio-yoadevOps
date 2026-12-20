import { createContext } from "react";
import { dictionary, type Lang } from "./dictionary";

export const STORAGE_KEY = "yoadevops-lang";

export function readInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "es" || stored === "en") return stored;
  return "en";
}

export interface LangCtx {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof dictionary)["en"];
}

export const LanguageContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  t: dictionary.en,
});
