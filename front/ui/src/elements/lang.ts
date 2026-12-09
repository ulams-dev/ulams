/**
 * The interface language of a browser element: the closest `lang` attribute above it (a card in another
 * language marks itself), else the page's `<html lang>`. The strings tables turn it into one of
 * `LEARNER_LOCALES` (`en`, `pl`, `zh`, `pt`, `es`).
 */
export const elementLang = (element: Element): string => element.closest("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en";
