import { useContext } from "react";
import { enUS } from "../i18n/locales/en-US";
import { jaJP } from "../i18n/locales/ja-JP";
import { ptBR } from "../i18n/locales/pt-BR";
import { LanguageContext } from "./languageContext";

const translations = {
  "en-US": enUS,
  "pt-BR": ptBR,
  "ja-JP": jaJP,
};

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  const translation = translations[context.language];

  const t = (
    key: string,
    variables?: Record<string, string | number>
  ): string => {
    const value = key.split(".").reduce<unknown>(
      (section, part) => {
        if (typeof section !== "object" || section === null) {
          return undefined;
        }

        return (section as Record<string, unknown>)[part];
      },
      translation
    );

    if (typeof value !== "string") {
      return key;
    }

    return Object.entries(variables ?? {}).reduce(
      (text, [name, replacement]) =>
        text.replaceAll(`{${name}}`, String(replacement)),
      value
    );
  };

  return { ...context, t };
}

