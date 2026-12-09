/**
 * Fixed interface strings of the catalogue (button labels, accessible names, badges) in the languages
 * of the learner interface (`LEARNER_LOCALES`): English (default), Polish, Simplified Chinese, Brazilian
 * Portuguese and Latin American Spanish. The product landing uses the first three only. Page content is
 * never here: it comes from the document. Components read the language from `pageLocale(Astro)` (the
 * learner page's language, else Astro i18n routing, see front/web/astro.config.mjs); without one, English.
 */
import type { TrainingLocale } from "./training-strings.ts";

export type UiLocale = TrainingLocale;

export interface UiStrings {
  featuresOf: string;
  featureCount: string;
  /** Link from a blog post back to the list of posts. */
  blogBack: string;
  /** Byline of a blog post; `{author}` is replaced. */
  blogBy: string;
  /** Accessible name of the list of topics of a post. */
  blogTags: string;
  /** Shown inside a blog video when the browser cannot play it. */
  blogNoVideo: string;
  /** Link text that downloads the video instead. */
  blogDownload: string;
  packageDocs: string;
  skip: string;
  navMain: string;
  navMobile: string;
  navFooter: string;
  menu: string;
  /** `{brand}` is replaced. */
  home: string;
  language: string;
  coming: string;
  /** Label of a package link in the feature index. */
  /** Accessible name of a feature group list; `{title}` is replaced. */
  roadmap: string;
  available: string;
  preview: string;
  quiz: string;
  pause: string;
  play: string;
  replay: string;
  orbitLabel: string;
  orbitPause: string;
  ringEngine: string;
  ringInterfaces: string;
  ringPlatform: string;
  waysToRun: string;
  returned: string;
  sr: Record<"prompt" | "cmd" | "cont" | "agent" | "out" | "spin" | "tool" | "add" | "del" | "ctx" | "note" | "user" | "assistant" | "card", string>;
  source: string;
  interview: string;
  outline: string;
  lessonDraft: string;
  sources: string;
  logo: string;
  radius: string;
  compareHint: string;
  compareLegend: string;
  compareFeature: string;
  /** `{date}` is replaced. */
  compareAsOfCaption: string;
  compareAsOf: string;
  notDocumented: string;
  /** `{n}` is replaced. */
  sourcesCount: string;
  /** `{date}` is replaced. */
  checked: string;
  terminal: string;
  /** Contains `{link}` where the ulams link goes. */
  footerBuiltOn: string;
  /** Placeholder until the browser fills in the contact address. */
  mailLabel: string;
  newTab: string;
  studioWindow: string;
  adminSection: string;
  adminNew: string;
  adminCourse: string;
  adminStatus: string;
  adminLearners: string;
  /** "Extra help for you" card on the lesson page (Learner Insights). */
  supportTitle: string;
  supportGenerating: string;
  supportFailed: string;
  supportWhy: string;
  supportSources: string;
  /** Self-test cards (FlipCards): the reveal button and the hidden prefix of the back. */
  flipShow: string;
  flipHide: string;
  flipAnswer: string;
  supportFeedbackLabel: string;
  supportHelped: string;
  supportNotHelpful: string;
  supportSaved: string;
  supportSaveFailed: string;
  supportHide: string;
  supportHideAsk: string;
  supportHideYes: string;
  supportHideNo: string;
  supportHidden: string;
  supportJump: string;
  supportCheck: string;
  supportChoose: string;
  supportCorrect: string;
  supportNotQuite: string;
  supportNoScript: string;
  /** Lesson shown in parts (adaptive lesson view). `{n}` and `{total}` are replaced. */
  partsGroup: string;
  partsStatus: string;
  partsPrevious: string;
  partsNext: string;
  /** The learner's lesson view settings (adaptive presentation). */
  lessonViewTitle: string;
  lessonViewHelp: string;
  lessonViewDensity: string;
  lessonViewComfortable: string;
  lessonViewCompact: string;
  lessonViewChunking: string;
  lessonViewWhole: string;
  lessonViewSteps: string;
  lessonViewNavigation: string;
  lessonViewOverview: string;
  lessonViewLinear: string;
  lessonViewHints: string;
  lessonViewHintsNone: string;
  lessonViewSave: string;
  lessonViewReset: string;
  lessonViewSaved: string;
  lessonViewFailed: string;
  lessonViewSuggested: string;
  lessonViewWhy: string;
  lessonViewShowWhole: string;
  lessonViewYours: string;
  supportThoughts: string;
  /** Added to the card heading when a lesson has several cards; `{n}` and `{total}` are replaced. */
  supportPosition: string;
  /** Feynman reflection ("explain it in your own words") and the AI-assisted lesson label. */
  reflectPrompt: string;
  reflectCounter: string;
  reflectPrivacy: string;
  reflectSubmit: string;
  reflectBusy: string;
  reflectTooShort: string;
  reflectRight: string;
  reflectMissing: string;
  reflectFollowUp: string;
  reflectLeft: string;
  reflectAgain: string;
  reflectLimit: string;
  reflectOff: string;
  reflectError: string;
  reflectNoScript: string;
  aiFeedbackLabel: string;
  aiAssistedLabel: string;
}

const en: UiStrings = {
  featuresOf: "Features for {title}",
  featureCount: "{n} features",
  blogBack: "All posts",
  blogBy: "By {author}",
  blogTags: "Topics",
  blogNoVideo: "Your browser cannot play this video.",
  blogDownload: "Download it",
  packageDocs: "Package documentation",
  skip: "Skip to content",
  navMain: "Main",
  navMobile: "Mobile",
  navFooter: "Footer",
  menu: "Menu",
  home: "{brand}, home",
  language: "Language",
  coming: "Coming",
  roadmap: "On the roadmap",
  available: "Available",
  preview: "Preview",
  quiz: "Quiz",
  pause: "Pause",
  play: "Play",
  replay: "Replay",
  orbitLabel: "What ulams covers",
  orbitPause: "Pause the orbit animation",
  ringEngine: "Course engine",
  ringInterfaces: "Interfaces",
  ringPlatform: "Platform",
  waysToRun: "Ways to run ulams",
  returned: "returned",
  sr: {
    prompt: "You ask Claude Code",
    cmd: "Command",
    cont: "Command, continued",
    agent: "Claude Code",
    out: "Output",
    spin: "Running",
    tool: "Tool call",
    add: "Added line",
    del: "Removed line",
    ctx: "Unchanged line",
    note: "Comment",
    user: "You",
    assistant: "Claude",
    card: "Proposal",
  },
  source: "Source",
  interview: "Interview",
  outline: "Outline",
  lessonDraft: "Lesson draft",
  sources: "Sources",
  logo: "Logo",
  radius: "Radius",
  compareHint: "Scroll sideways to see every product →",
  compareLegend: "Which products to compare",
  compareFeature: "Feature",
  compareAsOfCaption: ", as of {date}",
  compareAsOf: "As of {date}. Facts about other products come from their official documentation, pricing pages and licences; they change, so check the sources.",
  notDocumented: "Not documented",
  sourcesCount: "Sources ({n})",
  checked: " (checked {date})",
  terminal: "Terminal",
  studioWindow: "Studio · Course builder",
  adminSection: "Section",
  adminNew: "New course",
  adminCourse: "Course",
  adminStatus: "Status",
  adminLearners: "Learners",
  footerBuiltOn: "Built on {link}, the open headless LMS.",
  mailLabel: "Email",
  newTab: "(opens in a new tab)",
  supportTitle: "Extra help for you",
  supportGenerating: "Preparing an explanation…",
  supportFailed: "We could not prepare extra help this time.",
  supportWhy: "Why am I seeing this?",
  supportSources: "Sources",
  flipShow: "Show answer",
  flipHide: "Hide answer",
  flipAnswer: "Answer: ",
  supportFeedbackLabel: "Was this extra help useful?",
  supportHelped: "This helped",
  supportNotHelpful: "Not helpful",
  supportSaved: "Thanks. Your answer is saved.",
  supportSaveFailed: "Could not save that. Try again.",
  supportHide: "Hide extra help for this lesson",
  supportHideAsk: "Hide this help? It will not come back for this lesson.",
  supportHideYes: "Yes, hide it",
  supportHideNo: "Keep it",
  supportHidden: "Extra help hidden for this lesson.",
  supportJump: "Extra help is available below",
  supportCheck: "Check",
  supportChoose: "Choose an answer first.",
  supportCorrect: "Correct",
  supportNotQuite: "Not quite",
  supportNoScript: "Checking an answer needs JavaScript.",
  partsGroup: "Lesson in parts",
  partsStatus: "Part {n} of {total}",
  partsPrevious: "Previous part",
  partsNext: "Next part",
  lessonViewTitle: "Lesson view",
  lessonViewHelp: "Choose how lessons look. Only you see these choices, and they never change your results.",
  lessonViewDensity: "Text spacing",
  lessonViewComfortable: "Comfortable",
  lessonViewCompact: "Compact",
  lessonViewChunking: "Lesson parts",
  lessonViewWhole: "Whole lesson",
  lessonViewSteps: "One part at a time",
  lessonViewNavigation: "Navigation",
  lessonViewOverview: "Course overview",
  lessonViewLinear: "Step by step",
  lessonViewHints: "Hints shown at the start of an exercise",
  lessonViewHintsNone: "None",
  lessonViewSave: "Save lesson view",
  lessonViewReset: "Reset to suggested",
  lessonViewSaved: "Your lesson view is saved.",
  lessonViewFailed: "The lesson view could not be saved. Try again in a moment.",
  lessonViewSuggested: "We adjusted this lesson view for you.",
  lessonViewWhy: "Why was it adjusted?",
  lessonViewShowWhole: "Show the whole lesson",
  lessonViewYours: "You changed the suggested lesson view.",
  supportThoughts: "Your thoughts (stay on this device)",
  supportPosition: "{n} of {total}",
  reflectPrompt: "Explain it in your own words",
  reflectCounter: "{n} of {max} characters",
  reflectPrivacy: "Your text is sent to the AI provider to give feedback. Don't include personal details.",
  reflectSubmit: "Get feedback",
  reflectBusy: "Getting feedback…",
  reflectTooShort: "Write at least 10 characters first.",
  reflectRight: "What you got right",
  reflectMissing: "What is missing",
  reflectFollowUp: "A question to think about next",
  reflectLeft: "{n} left today",
  reflectAgain: "Explain it again",
  reflectLimit: "You have used all of today's feedback requests. Your text is still here; try again tomorrow.",
  reflectOff: "AI feedback is not available right now. Your text is still here; try again later.",
  reflectError: "We could not get feedback. Your text is still here; try again.",
  reflectNoScript: "Getting feedback needs JavaScript.",
  aiFeedbackLabel: "AI feedback, based on this course's sources",
  aiAssistedLabel: "Created with AI assistance and reviewed by the author",
};

const pl: UiStrings = {
  featuresOf: "Funkcje: {title}",
  featureCount: "Funkcje: {n}",
  blogBack: "Wszystkie wpisy",
  blogBy: "Autor: {author}",
  blogTags: "Tematy",
  blogNoVideo: "Twoja przeglądarka nie odtworzy tego filmu.",
  blogDownload: "Pobierz go",
  packageDocs: "Dokumentacja pakietu",
  skip: "Przejdź do treści",
  navMain: "Główna",
  navMobile: "Mobilna",
  navFooter: "Stopka",
  menu: "Menu",
  home: "{brand}, strona główna",
  language: "Język",
  coming: "Wkrótce",
  roadmap: "W planach",
  available: "Dostępne",
  preview: "Wersja zapoznawcza",
  quiz: "Quiz",
  pause: "Wstrzymaj",
  play: "Wznów",
  replay: "Odtwórz ponownie",
  orbitLabel: "Co obejmuje ulams",
  orbitPause: "Zatrzymaj animację orbity",
  ringEngine: "Silnik kursów",
  ringInterfaces: "Interfejsy",
  ringPlatform: "Platforma",
  waysToRun: "Sposoby obsługi ulams",
  returned: "zwróciło",
  sr: {
    prompt: "Prosisz Claude Code",
    cmd: "Polecenie",
    cont: "Polecenie, ciąg dalszy",
    agent: "Claude Code",
    out: "Wynik",
    spin: "W toku",
    tool: "Wywołanie narzędzia",
    add: "Dodany wiersz",
    del: "Usunięty wiersz",
    ctx: "Wiersz bez zmian",
    note: "Komentarz",
    user: "Ty",
    assistant: "Claude",
    card: "Propozycja",
  },
  source: "Źródło",
  interview: "Wywiad",
  outline: "Konspekt",
  lessonDraft: "Szkic lekcji",
  sources: "Źródła",
  logo: "Logo",
  radius: "Zaokrąglenie",
  compareHint: "Przewiń w bok, aby zobaczyć wszystkie produkty →",
  compareLegend: "Które produkty porównać",
  compareFeature: "Funkcja",
  compareAsOfCaption: ", stan na {date}",
  compareAsOf: "Stan na {date}. Informacje o innych produktach pochodzą z ich oficjalnej dokumentacji, cenników i licencji; zmieniają się, więc sprawdź źródła.",
  notDocumented: "Brak danych",
  sourcesCount: "Źródła ({n})",
  checked: " (sprawdzono {date})",
  terminal: "Terminal",
  studioWindow: "Studio · Kreator kursów",
  adminSection: "Sekcja",
  adminNew: "Nowy kurs",
  adminCourse: "Kurs",
  adminStatus: "Status",
  adminLearners: "Kursanci",
  footerBuiltOn: "Zbudowane na {link}, otwartym headless LMS.",
  mailLabel: "E-mail",
  newTab: "(otwiera się w nowej karcie)",
  supportTitle: "Dodatkowa pomoc dla Ciebie",
  supportGenerating: "Przygotowujemy wyjaśnienie…",
  supportFailed: "Tym razem nie udało się przygotować dodatkowej pomocy.",
  supportWhy: "Dlaczego to widzę?",
  supportSources: "Źródła",
  flipShow: "Pokaż odpowiedź",
  flipHide: "Ukryj odpowiedź",
  flipAnswer: "Odpowiedź: ",
  supportFeedbackLabel: "Czy ta pomoc była przydatna?",
  supportHelped: "To pomogło",
  supportNotHelpful: "Nie pomogło",
  supportSaved: "Dziękujemy. Odpowiedź została zapisana.",
  supportSaveFailed: "Nie udało się tego zapisać. Spróbuj ponownie.",
  supportHide: "Ukryj dodatkową pomoc w tej lekcji",
  supportHideAsk: "Ukryć tę pomoc? Nie wróci w tej lekcji.",
  supportHideYes: "Tak, ukryj",
  supportHideNo: "Zostaw",
  supportHidden: "Dodatkowa pomoc w tej lekcji jest ukryta.",
  supportJump: "Dodatkowa pomoc jest poniżej",
  supportCheck: "Sprawdź",
  supportChoose: "Najpierw wybierz odpowiedź.",
  supportCorrect: "Dobrze",
  supportNotQuite: "Jeszcze nie",
  supportNoScript: "Sprawdzanie odpowiedzi wymaga JavaScriptu.",
  partsGroup: "Lekcja w częściach",
  partsStatus: "Część {n} z {total}",
  partsPrevious: "Poprzednia część",
  partsNext: "Następna część",
  lessonViewTitle: "Widok lekcji",
  lessonViewHelp: "Wybierz, jak wyglądają lekcje. Te ustawienia widzisz tylko Ty i nie zmieniają one Twoich wyników.",
  lessonViewDensity: "Odstępy w tekście",
  lessonViewComfortable: "Wygodne",
  lessonViewCompact: "Zwarte",
  lessonViewChunking: "Części lekcji",
  lessonViewWhole: "Cała lekcja",
  lessonViewSteps: "Jedna część naraz",
  lessonViewNavigation: "Nawigacja",
  lessonViewOverview: "Przegląd kursu",
  lessonViewLinear: "Krok po kroku",
  lessonViewHints: "Podpowiedzi widoczne na początku ćwiczenia",
  lessonViewHintsNone: "Brak",
  lessonViewSave: "Zapisz widok lekcji",
  lessonViewReset: "Wróć do sugerowanego",
  lessonViewSaved: "Widok lekcji został zapisany.",
  lessonViewFailed: "Nie udało się zapisać widoku lekcji. Spróbuj za chwilę.",
  lessonViewSuggested: "Dostosowaliśmy dla Ciebie widok tej lekcji.",
  lessonViewWhy: "Dlaczego go zmieniono?",
  lessonViewShowWhole: "Pokaż całą lekcję",
  lessonViewYours: "Zmieniono sugerowany widok lekcji.",
  supportThoughts: "Twoje przemyślenia (zostają na tym urządzeniu)",
  supportPosition: "{n} z {total}",
  reflectPrompt: "Wyjaśnij to własnymi słowami",
  reflectCounter: "{n} z {max} znaków",
  reflectPrivacy: "Twój tekst trafia do dostawcy AI, aby uzyskać informację zwrotną. Nie podawaj danych osobowych.",
  reflectSubmit: "Uzyskaj informację zwrotną",
  reflectBusy: "Przygotowuję informację zwrotną…",
  reflectTooShort: "Najpierw napisz co najmniej 10 znaków.",
  reflectRight: "Co Ci się udało",
  reflectMissing: "Czego brakuje",
  reflectFollowUp: "Pytanie do przemyślenia",
  reflectLeft: "Pozostało dziś: {n}",
  reflectAgain: "Wyjaśnij jeszcze raz",
  reflectLimit: "Wykorzystano dzisiejszy limit próśb o informację zwrotną. Twój tekst nadal tu jest; spróbuj jutro.",
  reflectOff: "Informacja zwrotna od AI jest teraz niedostępna. Twój tekst nadal tu jest; spróbuj później.",
  reflectError: "Nie udało się uzyskać informacji zwrotnej. Twój tekst nadal tu jest; spróbuj ponownie.",
  reflectNoScript: "Informacja zwrotna wymaga włączonego JavaScriptu.",
  aiFeedbackLabel: "Informacja zwrotna od AI, oparta na źródłach tego kursu",
  aiAssistedLabel: "Powstało z pomocą AI i zostało sprawdzone przez autora",
};

const zh: UiStrings = {
  featuresOf: "{title} 的功能",
  featureCount: "{n} 项功能",
  blogBack: "全部文章",
  blogBy: "作者：{author}",
  blogTags: "主题",
  blogNoVideo: "您的浏览器无法播放此视频。",
  blogDownload: "下载视频",
  packageDocs: "软件包文档",
  skip: "跳到正文",
  navMain: "主导航",
  navMobile: "移动端导航",
  navFooter: "页脚导航",
  menu: "菜单",
  home: "{brand}，返回首页",
  language: "语言",
  coming: "即将推出",
  roadmap: "已列入路线图",
  available: "已可用",
  preview: "预览版",
  quiz: "测验",
  pause: "暂停",
  play: "播放",
  replay: "重播",
  orbitLabel: "ulams 的能力范围",
  orbitPause: "暂停轨道动画",
  ringEngine: "课程引擎",
  ringInterfaces: "操作界面",
  ringPlatform: "平台",
  waysToRun: "运行 ulams 的方式",
  returned: "返回",
  sr: {
    prompt: "你对 Claude Code 说",
    cmd: "命令",
    cont: "命令（续）",
    agent: "Claude Code",
    out: "输出",
    spin: "进行中",
    tool: "工具调用",
    add: "新增行",
    del: "删除行",
    ctx: "未改动行",
    note: "注释",
    user: "你",
    assistant: "Claude",
    card: "修改建议",
  },
  source: "来源",
  interview: "访谈",
  outline: "大纲",
  lessonDraft: "课程草稿",
  sources: "来源",
  logo: "标志",
  radius: "圆角",
  compareHint: "向左滑动查看所有产品 →",
  compareLegend: "选择要对比的产品",
  compareFeature: "功能",
  compareAsOfCaption: "，截至 {date}",
  compareAsOf: "截至 {date}。其他产品的信息来自其官方文档、定价页面和许可证；这些内容会变化，请以来源为准。",
  notDocumented: "未说明",
  sourcesCount: "来源（{n}）",
  checked: "（核查于 {date}）",
  terminal: "终端",
  studioWindow: "工作室 · 课程构建器",
  adminSection: "栏目",
  adminNew: "新建课程",
  adminCourse: "课程",
  adminStatus: "状态",
  adminLearners: "学员",
  footerBuiltOn: "基于 {link} 构建，一个开放的无头 LMS。",
  mailLabel: "邮箱",
  newTab: "（在新标签页中打开）",
  supportTitle: "为你准备的额外帮助",
  supportGenerating: "正在准备讲解……",
  supportFailed: "这次未能准备好额外帮助。",
  supportWhy: "为什么会看到这个？",
  supportSources: "来源",
  flipShow: "显示答案",
  flipHide: "隐藏答案",
  flipAnswer: "答案：",
  supportFeedbackLabel: "这份额外帮助有用吗？",
  supportHelped: "有帮助",
  supportNotHelpful: "没有帮助",
  supportSaved: "谢谢，你的回答已保存。",
  supportSaveFailed: "无法保存，请重试。",
  supportHide: "在本课中隐藏额外帮助",
  supportHideAsk: "隐藏这份帮助？本课中将不再显示。",
  supportHideYes: "是，隐藏",
  supportHideNo: "保留",
  supportHidden: "本课的额外帮助已隐藏。",
  supportJump: "下方有额外帮助",
  supportCheck: "检查",
  supportChoose: "请先选择一个答案。",
  supportCorrect: "正确",
  supportNotQuite: "不太对",
  supportNoScript: "检查答案需要启用 JavaScript。",
  partsGroup: "分段课程",
  partsStatus: "第 {n} 部分，共 {total} 部分",
  partsPrevious: "上一部分",
  partsNext: "下一部分",
  lessonViewTitle: "课程视图",
  lessonViewHelp: "选择课程的显示方式。只有你能看到这些选择，它们不会影响你的成绩。",
  lessonViewDensity: "文字间距",
  lessonViewComfortable: "舒适",
  lessonViewCompact: "紧凑",
  lessonViewChunking: "课程分段",
  lessonViewWhole: "整节课",
  lessonViewSteps: "一次一部分",
  lessonViewNavigation: "导航",
  lessonViewOverview: "课程概览",
  lessonViewLinear: "逐步前进",
  lessonViewHints: "练习开始时显示的提示",
  lessonViewHintsNone: "无",
  lessonViewSave: "保存课程视图",
  lessonViewReset: "恢复为建议设置",
  lessonViewSaved: "课程视图已保存。",
  lessonViewFailed: "无法保存课程视图，请稍后再试。",
  lessonViewSuggested: "我们已为你调整了本课的视图。",
  lessonViewWhy: "为什么调整？",
  lessonViewShowWhole: "显示整节课",
  lessonViewYours: "你更改了建议的课程视图。",
  supportThoughts: "你的想法（仅保存在此设备上）",
  supportPosition: "第 {n} 项，共 {total} 项",
  reflectPrompt: "用你自己的话解释",
  reflectCounter: "{n} / {max} 个字符",
  reflectPrivacy: "你的文字会发送给 AI 服务商以获取反馈。请勿包含个人信息。",
  reflectSubmit: "获取反馈",
  reflectBusy: "正在获取反馈…",
  reflectTooShort: "请先写至少 10 个字符。",
  reflectRight: "你做对的地方",
  reflectMissing: "还缺少什么",
  reflectFollowUp: "接下来可以思考的问题",
  reflectLeft: "今天还剩 {n} 次",
  reflectAgain: "再解释一次",
  reflectLimit: "今天的反馈次数已用完。你的文字仍保留在这里，请明天再试。",
  reflectOff: "AI 反馈暂时不可用。你的文字仍保留在这里，请稍后再试。",
  reflectError: "无法获取反馈。你的文字仍保留在这里，请重试。",
  reflectNoScript: "获取反馈需要启用 JavaScript。",
  aiFeedbackLabel: "AI 反馈，基于本课程的来源",
  aiAssistedLabel: "由 AI 辅助创建，并经作者审核",
};

const pt: UiStrings = {
  featuresOf: "Recursos de {title}",
  featureCount: "Recursos: {n}",
  blogBack: "Todos os artigos",
  blogBy: "Por {author}",
  blogTags: "Tópicos",
  blogNoVideo: "Seu navegador não consegue reproduzir este vídeo.",
  blogDownload: "Baixe o vídeo",
  packageDocs: "Documentação do pacote",
  skip: "Pular para o conteúdo",
  navMain: "Principal",
  navMobile: "Móvel",
  navFooter: "Rodapé",
  menu: "Menu",
  home: "{brand}, início",
  language: "Idioma",
  coming: "Em breve",
  roadmap: "Nos planos",
  available: "Disponível",
  preview: "Versão prévia",
  quiz: "Questionário",
  pause: "Pausar",
  play: "Reproduzir",
  replay: "Repetir",
  orbitLabel: "O que o ulams abrange",
  orbitPause: "Pausar a animação da órbita",
  ringEngine: "Motor de cursos",
  ringInterfaces: "Interfaces",
  ringPlatform: "Plataforma",
  waysToRun: "Formas de usar o ulams",
  returned: "retornou",
  sr: {
    prompt: "Você pede ao Claude Code",
    cmd: "Comando",
    cont: "Comando, continuação",
    agent: "Claude Code",
    out: "Saída",
    spin: "Em execução",
    tool: "Chamada de ferramenta",
    add: "Linha adicionada",
    del: "Linha removida",
    ctx: "Linha sem alteração",
    note: "Comentário",
    user: "Você",
    assistant: "Claude",
    card: "Proposta",
  },
  source: "Fonte",
  interview: "Entrevista",
  outline: "Estrutura",
  lessonDraft: "Rascunho da aula",
  sources: "Fontes",
  logo: "Logo",
  radius: "Arredondamento",
  compareHint: "Role para o lado para ver todos os produtos →",
  compareLegend: "Quais produtos comparar",
  compareFeature: "Recurso",
  compareAsOfCaption: ", dados de {date}",
  compareAsOf: "Dados de {date}. As informações sobre outros produtos vêm da documentação oficial, das páginas de preços e das licenças de cada um; elas mudam, então confira as fontes.",
  notDocumented: "Não documentado",
  sourcesCount: "Fontes ({n})",
  checked: " (verificado em {date})",
  terminal: "Terminal",
  studioWindow: "Studio · Criador de cursos",
  adminSection: "Seção",
  adminNew: "Novo curso",
  adminCourse: "Curso",
  adminStatus: "Status",
  adminLearners: "Alunos",
  footerBuiltOn: "Construído com {link}, o LMS headless aberto.",
  mailLabel: "E-mail",
  newTab: "(abre em uma nova aba)",
  supportTitle: "Ajuda extra para você",
  supportGenerating: "Preparando uma explicação…",
  supportFailed: "Não conseguimos preparar ajuda extra desta vez.",
  supportWhy: "Por que estou vendo isso?",
  supportSources: "Fontes",
  flipShow: "Mostrar resposta",
  flipHide: "Ocultar resposta",
  flipAnswer: "Resposta: ",
  supportFeedbackLabel: "Esta ajuda extra foi útil?",
  supportHelped: "Ajudou",
  supportNotHelpful: "Não ajudou",
  supportSaved: "Obrigado. Sua resposta foi salva.",
  supportSaveFailed: "Não foi possível salvar. Tente novamente.",
  supportHide: "Ocultar a ajuda extra nesta aula",
  supportHideAsk: "Ocultar esta ajuda? Ela não voltará a aparecer nesta aula.",
  supportHideYes: "Sim, ocultar",
  supportHideNo: "Manter",
  supportHidden: "A ajuda extra foi ocultada nesta aula.",
  supportJump: "Há ajuda extra disponível abaixo",
  supportCheck: "Verificar",
  supportChoose: "Escolha uma resposta primeiro.",
  supportCorrect: "Correto",
  supportNotQuite: "Não é bem isso",
  supportNoScript: "É preciso ativar o JavaScript para verificar a resposta.",
  partsGroup: "Aula em partes",
  partsStatus: "Parte {n} de {total}",
  partsPrevious: "Parte anterior",
  partsNext: "Próxima parte",
  lessonViewTitle: "Visualização da aula",
  lessonViewHelp: "Escolha como as aulas aparecem. Só você vê essas escolhas, e elas nunca alteram seus resultados.",
  lessonViewDensity: "Espaçamento do texto",
  lessonViewComfortable: "Confortável",
  lessonViewCompact: "Compacto",
  lessonViewChunking: "Partes da aula",
  lessonViewWhole: "Aula inteira",
  lessonViewSteps: "Uma parte por vez",
  lessonViewNavigation: "Navegação",
  lessonViewOverview: "Visão geral do curso",
  lessonViewLinear: "Passo a passo",
  lessonViewHints: "Dicas exibidas no início de um exercício",
  lessonViewHintsNone: "Nenhuma",
  lessonViewSave: "Salvar visualização",
  lessonViewReset: "Voltar à sugestão",
  lessonViewSaved: "Sua visualização da aula foi salva.",
  lessonViewFailed: "Não foi possível salvar a visualização da aula. Tente novamente em instantes.",
  lessonViewSuggested: "Ajustamos a visualização desta aula para você.",
  lessonViewWhy: "Por que foi ajustada?",
  lessonViewShowWhole: "Mostrar a aula inteira",
  lessonViewYours: "Você alterou a visualização sugerida da aula.",
  supportThoughts: "Suas ideias (ficam neste dispositivo)",
  supportPosition: "{n} de {total}",
  reflectPrompt: "Explique com suas próprias palavras",
  reflectCounter: "{n} de {max} caracteres",
  reflectPrivacy: "Seu texto é enviado ao provedor de IA para gerar o feedback. Não inclua dados pessoais.",
  reflectSubmit: "Receber feedback",
  reflectBusy: "Gerando feedback…",
  reflectTooShort: "Escreva pelo menos 10 caracteres primeiro.",
  reflectRight: "O que você acertou",
  reflectMissing: "O que está faltando",
  reflectFollowUp: "Uma pergunta para você refletir",
  reflectLeft: "Pedidos restantes hoje: {n}",
  reflectAgain: "Explicar de novo",
  reflectLimit: "Você usou todos os pedidos de feedback de hoje. Seu texto continua aqui; tente novamente amanhã.",
  reflectOff: "O feedback da IA não está disponível no momento. Seu texto continua aqui; tente novamente mais tarde.",
  reflectError: "Não conseguimos gerar o feedback. Seu texto continua aqui; tente novamente.",
  reflectNoScript: "É preciso ativar o JavaScript para receber feedback.",
  aiFeedbackLabel: "Feedback da IA, baseado nas fontes deste curso",
  aiAssistedLabel: "Criado com auxílio de IA e revisado pelo autor",
};

const es: UiStrings = {
  featuresOf: "Funciones de {title}",
  featureCount: "Funciones: {n}",
  blogBack: "Todos los artículos",
  blogBy: "Por {author}",
  blogTags: "Temas",
  blogNoVideo: "Tu navegador no puede reproducir este video.",
  blogDownload: "Descarga el video",
  packageDocs: "Documentación del paquete",
  skip: "Saltar al contenido",
  navMain: "Principal",
  navMobile: "Móvil",
  navFooter: "Pie de página",
  menu: "Menú",
  home: "{brand}, inicio",
  language: "Idioma",
  coming: "Próximamente",
  roadmap: "Previsto",
  available: "Disponible",
  preview: "Versión preliminar",
  quiz: "Cuestionario",
  pause: "Pausar",
  play: "Reproducir",
  replay: "Repetir",
  orbitLabel: "Qué abarca ulams",
  orbitPause: "Pausar la animación de la órbita",
  ringEngine: "Motor de cursos",
  ringInterfaces: "Interfaces",
  ringPlatform: "Plataforma",
  waysToRun: "Formas de usar ulams",
  returned: "devolvió",
  sr: {
    prompt: "Le pides a Claude Code",
    cmd: "Comando",
    cont: "Comando, continuación",
    agent: "Claude Code",
    out: "Salida",
    spin: "En ejecución",
    tool: "Llamada a herramienta",
    add: "Línea agregada",
    del: "Línea eliminada",
    ctx: "Línea sin cambios",
    note: "Comentario",
    user: "Tú",
    assistant: "Claude",
    card: "Propuesta",
  },
  source: "Fuente",
  interview: "Entrevista",
  outline: "Esquema",
  lessonDraft: "Borrador de la lección",
  sources: "Fuentes",
  logo: "Logo",
  radius: "Redondeado",
  compareHint: "Desplázate hacia los lados para ver todos los productos →",
  compareLegend: "Qué productos comparar",
  compareFeature: "Función",
  compareAsOfCaption: ", datos de {date}",
  compareAsOf: "Datos de {date}. La información sobre otros productos proviene de su documentación oficial, sus páginas de precios y sus licencias; cambia con el tiempo, así que consulta las fuentes.",
  notDocumented: "No documentado",
  sourcesCount: "Fuentes ({n})",
  checked: " (verificado el {date})",
  terminal: "Terminal",
  studioWindow: "Studio · Creador de cursos",
  adminSection: "Sección",
  adminNew: "Nuevo curso",
  adminCourse: "Curso",
  adminStatus: "Estado",
  adminLearners: "Estudiantes",
  footerBuiltOn: "Construido con {link}, el LMS headless abierto.",
  mailLabel: "Correo electrónico",
  newTab: "(se abre en una pestaña nueva)",
  supportTitle: "Ayuda extra para ti",
  supportGenerating: "Preparando una explicación…",
  supportFailed: "No pudimos preparar ayuda extra esta vez.",
  supportWhy: "¿Por qué veo esto?",
  supportSources: "Fuentes",
  flipShow: "Mostrar respuesta",
  flipHide: "Ocultar respuesta",
  flipAnswer: "Respuesta: ",
  supportFeedbackLabel: "¿Fue útil esta ayuda extra?",
  supportHelped: "Me ayudó",
  supportNotHelpful: "No me ayudó",
  supportSaved: "Gracias. Tu respuesta se guardó.",
  supportSaveFailed: "No se pudo guardar. Inténtalo de nuevo.",
  supportHide: "Ocultar la ayuda extra en esta lección",
  supportHideAsk: "¿Ocultar esta ayuda? No volverá a aparecer en esta lección.",
  supportHideYes: "Sí, ocultarla",
  supportHideNo: "Mantener",
  supportHidden: "Se ocultó la ayuda extra en esta lección.",
  supportJump: "Hay ayuda extra disponible más abajo",
  supportCheck: "Verificar",
  supportChoose: "Primero elige una respuesta.",
  supportCorrect: "Correcto",
  supportNotQuite: "No del todo",
  supportNoScript: "Verificar una respuesta requiere JavaScript.",
  partsGroup: "Lección en partes",
  partsStatus: "Parte {n} de {total}",
  partsPrevious: "Parte anterior",
  partsNext: "Siguiente parte",
  lessonViewTitle: "Vista de la lección",
  lessonViewHelp: "Elige cómo se ven las lecciones. Solo tú ves estas opciones y nunca cambian tus resultados.",
  lessonViewDensity: "Espaciado del texto",
  lessonViewComfortable: "Amplio",
  lessonViewCompact: "Compacto",
  lessonViewChunking: "Partes de la lección",
  lessonViewWhole: "Lección completa",
  lessonViewSteps: "Una parte a la vez",
  lessonViewNavigation: "Navegación",
  lessonViewOverview: "Vista general del curso",
  lessonViewLinear: "Paso a paso",
  lessonViewHints: "Pistas que se muestran al inicio de un ejercicio",
  lessonViewHintsNone: "Ninguna",
  lessonViewSave: "Guardar vista",
  lessonViewReset: "Volver a la sugerida",
  lessonViewSaved: "Tu vista de la lección se guardó.",
  lessonViewFailed: "No se pudo guardar la vista de la lección. Inténtalo de nuevo en un momento.",
  lessonViewSuggested: "Ajustamos la vista de esta lección para ti.",
  lessonViewWhy: "¿Por qué se ajustó?",
  lessonViewShowWhole: "Mostrar la lección completa",
  lessonViewYours: "Cambiaste la vista sugerida de la lección.",
  supportThoughts: "Tus ideas (se quedan en este dispositivo)",
  supportPosition: "{n} de {total}",
  reflectPrompt: "Explícalo con tus propias palabras",
  reflectCounter: "{n} de {max} caracteres",
  reflectPrivacy: "Tu texto se envía al proveedor de IA para generar los comentarios. No incluyas datos personales.",
  reflectSubmit: "Recibir comentarios",
  reflectBusy: "Generando comentarios…",
  reflectTooShort: "Primero escribe al menos 10 caracteres.",
  reflectRight: "Lo que acertaste",
  reflectMissing: "Lo que falta",
  reflectFollowUp: "Una pregunta para seguir pensando",
  reflectLeft: "Solicitudes restantes hoy: {n}",
  reflectAgain: "Explicar de nuevo",
  reflectLimit: "Ya usaste todas las solicitudes de comentarios de hoy. Tu texto sigue aquí; inténtalo de nuevo mañana.",
  reflectOff: "Los comentarios de la IA no están disponibles en este momento. Tu texto sigue aquí; inténtalo de nuevo más tarde.",
  reflectError: "No pudimos obtener los comentarios. Tu texto sigue aquí; inténtalo de nuevo.",
  reflectNoScript: "Recibir comentarios requiere JavaScript.",
  aiFeedbackLabel: "Comentarios de la IA, basados en las fuentes de este curso",
  aiAssistedLabel: "Creado con ayuda de IA y revisado por el autor",
};

const TABLE: Record<UiLocale, UiStrings> = { en, pl, zh, pt, es };

/** The strings for a locale (`pl`, `zh-Hans`, `pt-BR`, `es-419`…); anything else is English. */
export function uiStrings(locale?: string | null): UiStrings {
  const base = (locale ?? "en").toLowerCase().split("-")[0] as UiLocale;
  return TABLE[base] ?? en;
}

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/**
 * The language of the page being rendered: the `uiLocale` a learner page sets on `Astro.locals` (those pages are not
 * path-routed: the language comes from the course or the tenant default, ADR 0106; Astro's `currentLocale` is
 * then only the default locale), else Astro's i18n routing (`Astro.currentLocale`, the landing pages), else the
 * language prefix of the path when the renderer has no routing configured (the container API of the tests).
 */
export const pageLocale = (astro: { currentLocale?: string; url?: URL; locals?: unknown }): string | undefined => {
  const fromPage = (astro.locals as { uiLocale?: unknown } | undefined)?.uiLocale;
  return (typeof fromPage === "string" ? fromPage : undefined) ?? astro.currentLocale ?? /^\/(pl|zh)(?:\/|$)/.exec(astro.url?.pathname ?? "")?.[1];
};
