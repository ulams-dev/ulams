import { describe, expect, it } from "vitest";
import { fill, formatDate, INTL_LOCALE, langTag, LEARNER_LOCALES, plural, trainingLocale, trainingStrings, type TrainingLocale } from "../src/lib/training-strings.ts";

const OTHERS = LEARNER_LOCALES.filter((l) => l !== "en");

describe("training strings", () => {
  it("has every key in every other language, none of them empty", () => {
    const keys = Object.keys(trainingStrings("en")).sort();
    for (const locale of OTHERS) {
      const table = trainingStrings(locale) as unknown as Record<string, unknown>;
      expect(Object.keys(table).sort(), locale).toEqual(keys);
      for (const key of keys) {
        const value = table[key];
        const text = typeof value === "string" ? [value] : Object.values(value as Record<string, string>);
        expect(text.every((t) => t.trim().length > 0), `${locale}.${key}`).toBe(true);
      }
    }
  });

  it("keeps the placeholders of the English text in every language", () => {
    const en = trainingStrings("en") as unknown as Record<string, string | Record<string, string>>;
    const holders = (v: string | Record<string, string>) => [...new Set((typeof v === "string" ? [v] : Object.values(v)).flatMap((s) => s.match(/\{\w+\}/g) ?? []))].sort();
    for (const locale of OTHERS) {
      const table = trainingStrings(locale) as unknown as Record<string, string | Record<string, string>>;
      for (const key of Object.keys(en)) expect(holders(table[key]!), `${locale}.${key}`).toEqual(holders(en[key]!));
    }
  });

  it("has the plural forms the language needs", () => {
    for (const locale of OTHERS) {
      const needed = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
      for (const [key, value] of Object.entries(trainingStrings(locale))) {
        if (typeof value !== "string") for (const form of needed) expect(Object.keys(value), `${locale}.${key} needs "${form}"`).toContain(form);
      }
    }
  });

  it("picks the locale from a language tag", () => {
    expect(trainingLocale("pl-PL")).toBe("pl");
    expect(trainingLocale("zh_Hans")).toBe("zh");
    expect(trainingLocale("pt-BR")).toBe("pt");
    expect(trainingLocale("pt_BR")).toBe("pt");
    expect(trainingLocale("es-419")).toBe("es");
    expect(trainingLocale("es-MX")).toBe("es");
    expect(trainingLocale("es_ES")).toBe("es");
    expect(trainingLocale("de")).toBe("en");
    expect(trainingLocale("Portuguese")).toBe("en");
    expect(trainingLocale("espresso")).toBe("en");
    expect(trainingLocale("ptx")).toBe("en");
    expect(trainingLocale(null)).toBe("en");
  });

  it("declares the interface languages once, with a region only for Intl and the lang attribute", () => {
    expect(LEARNER_LOCALES).toEqual(["en", "pl", "zh", "pt", "es"]);
    expect(Object.keys(INTL_LOCALE).sort()).toEqual([...LEARNER_LOCALES].sort());
    expect(INTL_LOCALE).toEqual({ en: "en-GB", pl: "pl-PL", zh: "zh-CN", pt: "pt-BR", es: "es-419" });
    expect(langTag("pt")).toBe("pt-BR");
    expect(langTag("es")).toBe("es-419");
    for (const tag of ["en", "pl", "zh", "zh-Hans", "pt-PT", "de", ""]) expect(langTag(tag), tag).toBe(tag);
  });

  it("uses the three Polish plural forms and the single Chinese form", () => {
    const forms = (l: TrainingLocale) => trainingStrings(l).statusOverdue;
    expect(plural("en", forms("en"), 1)).toBe("Overdue by 1 day");
    expect(plural("en", forms("en"), 3)).toBe("Overdue by 3 days");
    expect(plural("pl", forms("pl"), 1)).toBe("Po terminie o 1 dzień");
    expect(plural("pl", forms("pl"), 3)).toBe("Po terminie o 3 dni");
    expect(plural("pl", forms("pl"), 5)).toBe("Po terminie o 5 dni");
    expect(plural("zh", forms("zh"), 3)).toBe("已逾期 3 天");
  });

  it("puts 0 under the singular in Portuguese and under the plural in Spanish", () => {
    const forms = (l: TrainingLocale) => trainingStrings(l).statusOverdue;
    expect(plural("pt", forms("pt"), 0)).toBe("0 dia de atraso");
    expect(plural("pt", forms("pt"), 1)).toBe("1 dia de atraso");
    expect(plural("pt", forms("pt"), 2)).toBe("2 dias de atraso");
    expect(plural("es", forms("es"), 0)).toBe("0 días de retraso");
    expect(plural("es", forms("es"), 1)).toBe("1 día de retraso");
    expect(plural("es", forms("es"), 3)).toBe("3 días de retraso");
  });

  it("fills placeholders and formats dates in the locale, in UTC", () => {
    expect(fill("Due {date}", { date: "1 May" })).toBe("Due 1 May");
    expect(formatDate("en", "2026-10-21T23:30:00+00:00")).toBe("21 October 2026");
    expect(formatDate("pl", "2026-10-21T00:00:00+00:00")).toContain("października");
    expect(formatDate("zh", "2026-10-21T00:00:00+00:00")).toContain("2026");
    expect(formatDate("pt", "2026-10-21T23:30:00+00:00")).toBe("21 de outubro de 2026");
    expect(formatDate("es", "2026-10-21T23:30:00+00:00")).toBe("21 de octubre de 2026");
    expect(formatDate("en", null)).toBe("");
    expect(formatDate("en", "nope")).toBe("");
  });
});
