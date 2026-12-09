import { describe, expect, it } from "vitest";
import { accountStrings } from "../src/lib/account-strings.ts";
import { formatLabel, formatMinutes } from "../src/lib/format.ts";
import { formatNoticeDate, pendingNoticeText, updateNoticeText } from "../src/lib/notices.ts";
import { fill, minutesLabel, plural, playerLocale, playerStrings, themeKey } from "../src/lib/player-strings.ts";
import { pageLocale } from "../src/lib/i18n.ts";
import { LEARNER_LOCALES } from "../src/lib/training-strings.ts";

type Table = Record<string, unknown>;

const OTHERS = LEARNER_LOCALES.filter((l) => l !== "en");

const FORMS = ["zero", "one", "two", "few", "many", "other"];
const isPlural = (value: unknown): value is Record<string, string> => {
  if (!value || typeof value !== "object") return false;
  const entries = Object.entries(value as Table);
  return entries.length > 0 && entries.every(([k, v]) => typeof v === "string" && FORMS.includes(k));
};

/** Every text of a strings table by dotted path; the forms of a plural count as one entry (Polish has more forms than English). */
function entries(value: unknown, path = ""): Array<[string, string[]]> {
  if (typeof value === "string") return [[path, [value]]];
  if (isPlural(value)) return [[path, Object.values(value)]];
  if (value && typeof value === "object") return Object.entries(value as Table).flatMap(([k, v]) => entries(v, path ? `${path}.${k}` : k));
  return [];
}
const holders = (texts: string[]) => [...new Set(texts.flatMap((t) => t.match(/\{\w+\}/g) ?? []))].sort();

const TABLES: Array<[string, (lang: string) => unknown]> = [
  ["player strings", playerStrings],
  ["account strings", accountStrings],
];

describe.each(TABLES)("%s", (_name, table) => {
  const en = entries(table("en"));

  it("has every key in every other language, none of them empty", () => {
    for (const locale of OTHERS) {
      const other = entries(table(locale));
      expect(other.map(([path]) => path), locale).toEqual(en.map(([path]) => path));
      for (const [path, texts] of other) for (const text of texts) expect(text.trim().length, `${locale}.${path}`).toBeGreaterThan(0);
    }
  });

  it("has the plural forms the language needs", () => {
    const check = (value: unknown, locale: string, path = "") => {
      if (isPlural(value)) {
        const needed = new Intl.PluralRules(locale).resolvedOptions().pluralCategories.filter((c) => c !== "zero" || locale === "ar");
        for (const form of needed) expect(Object.keys(value), `${locale}.${path} needs "${form}"`).toContain(form);
      } else if (value && typeof value === "object") for (const [k, v] of Object.entries(value as Table)) check(v, locale, path ? `${path}.${k}` : k);
    };
    for (const locale of OTHERS) check(table(locale), locale);
  });

  it("keeps the placeholders of the English text in every language", () => {
    for (const locale of OTHERS) {
      const other = new Map(entries(table(locale)));
      for (const [path, texts] of en) expect(holders(other.get(path)!), `${locale}.${path}`).toEqual(holders(texts));
    }
  });
});

describe("player strings", () => {
  it("picks the language from a tag", () => {
    expect(playerLocale("pl-PL")).toBe("pl");
    expect(playerLocale("zh_Hans")).toBe("zh");
    expect(playerLocale("pt-BR")).toBe("pt");
    expect(playerLocale("pt_BR")).toBe("pt");
    expect(playerLocale("es-419")).toBe("es");
    expect(playerLocale("es-MX")).toBe("es");
    expect(playerLocale("de")).toBe("en");
    expect(playerLocale("espresso")).toBe("en");
    expect(playerLocale(undefined)).toBe("en");
    expect(themeKey("coffee")).toBe("coffee");
    expect(themeKey("unknown")).toBe("platform");
  });

  it("uses the Polish plural forms and the single Chinese form", () => {
    const forms = (l: string) => playerStrings(l).topicsCount;
    expect(plural("en", forms("en"), 1)).toBe("1 topic");
    expect(plural("pl", forms("pl"), 1)).toBe("1 temat");
    expect(plural("pl", forms("pl"), 3)).toBe("3 tematy");
    expect(plural("pl", forms("pl"), 5)).toBe("5 tematów");
    expect(plural("pl", forms("pl"), 22)).toBe("22 tematy");
    expect(plural("zh", forms("zh"), 7)).toBe("7 个主题");
  });

  it("puts 0 under the singular in Portuguese and under the plural in Spanish", () => {
    const forms = (l: string) => playerStrings(l).topicsCount;
    expect(plural("pt", forms("pt"), 0)).toBe("0 tópico");
    expect(plural("pt", forms("pt"), 1)).toBe("1 tópico");
    expect(plural("pt", forms("pt"), 2)).toBe("2 tópicos");
    expect(plural("es", forms("es"), 0)).toBe("0 temas");
    expect(plural("es", forms("es"), 1)).toBe("1 tema");
    expect(plural("es", forms("es"), 7)).toBe("7 temas");
  });

  it("writes minutes and hours in the language", () => {
    expect(minutesLabel("en", 5)).toBe("5 min");
    expect(minutesLabel("en", 75)).toBe("1 h 15 min");
    expect(minutesLabel("pl", 120)).toBe("2 godz.");
    expect(minutesLabel("zh", 75)).toBe("1 小时 15 分钟");
    expect(minutesLabel("pl", 0)).toBe("");
    expect(formatMinutes(90, "pl")).toBe("1 godz. 30 min");
    expect(formatMinutes(90)).toBe("1 h 30 min");
  });

  it("names the formats in the language and falls back to English", () => {
    expect(formatLabel("video")).toBe("Video");
    expect(formatLabel("quiz", "pl")).toBe("Quiz");
    expect(formatLabel("project", "zh")).toBe("项目");
    expect(formatLabel("unknown-kind", "pl")).toBe("unknown-kind");
  });

  it("fills placeholders", () => {
    expect(fill(playerStrings("pl").quizQuestionOf, { n: 2, total: 5 })).toBe("Pytanie 2 z 5");
    expect(fill(playerStrings("zh").quizQuestionOf, { n: 2, total: 5 })).toBe("第 2 题，共 5 题");
    expect(fill(playerStrings("pt").quizQuestionOf, { n: 2, total: 5 })).toBe("Questão 2 de 5");
    expect(fill(playerStrings("es").quizQuestionOf, { n: 2, total: 5 })).toBe("Pregunta 2 de 5");
  });

  it("words the Living Course notices in the language, with dates in the language", () => {
    expect(updateNoticeText({ date: "2026-10-09T10:00:00Z" }).title).toBe("Updated since you completed it, 9 October 2026.");
    expect(updateNoticeText({ date: "2026-10-09T10:00:00Z" }, "pl").title).toContain("października 2026");
    expect(updateNoticeText({ started: true, message: "Nowy przykład" }, "pl")).toEqual({ title: "Ta lekcja została zaktualizowana po rozpoczęciu przez Ciebie.", change: "Co się zmieniło: Nowy przykład" });
    expect(pendingNoticeText(null, "zh")).toContain("审核");
    expect(formatNoticeDate("2026-10-09T10:00:00Z", "zh")).toContain("2026");
    expect(formatNoticeDate("2026-10-09T10:00:00Z", "pt")).toBe("9 de outubro de 2026");
    expect(formatNoticeDate("2026-10-09T10:00:00Z", "es")).toBe("9 de octubre de 2026");
    expect(updateNoticeText({ date: "2026-10-09T10:00:00Z" }, "pt").title).toBe("Atualizada em 9 de outubro de 2026, depois que você a concluiu.");
    expect(updateNoticeText({ started: true, message: "Novo exemplo" }, "pt")).toEqual({ title: "Esta aula foi atualizada depois que você a começou.", change: "O que mudou: Novo exemplo" });
    expect(updateNoticeText({ date: "2026-10-09T10:00:00Z" }, "es").title).toBe("Actualizada el 9 de octubre de 2026, después de que la completaste.");
    expect(updateNoticeText({ started: true, message: "Nuevo ejemplo" }, "es")).toEqual({ title: "Esta lección se actualizó después de que la empezaste.", change: "Qué cambió: Nuevo ejemplo" });
    expect(pendingNoticeText("2026-10-09T10:00:00Z", "pt")).toBe("A fonte desta aula mudou em 9 de outubro de 2026; uma atualização está em revisão.");
    expect(pendingNoticeText(null, "es")).toBe("La fuente de esta lección cambió; hay una actualización en revisión.");
  });

  it("lets a learner page set the page language for the catalogue components", () => {
    expect(pageLocale({ locals: { uiLocale: "pl" } })).toBe("pl");
    expect(pageLocale({ currentLocale: "en", locals: { uiLocale: "pl" } })).toBe("pl");
    expect(pageLocale({ currentLocale: "zh", locals: {} })).toBe("zh");
    expect(pageLocale({ url: new URL("http://x.test/pl/faq") })).toBe("pl");
    expect(pageLocale({ locals: {} })).toBeUndefined();
  });
});
