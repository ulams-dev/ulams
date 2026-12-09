/**
 * Interface strings of "my training, certificates and skills" (account pages, the finish page and the
 * `<ulams-certificate-badge>` widget) in English, Polish, Simplified Chinese, Brazilian Portuguese and Latin
 * American Spanish. Course titles, skill names and every other API text are never translated here. Plural
 * forms go through `Intl.PluralRules` (Polish has `one`, `few`, `many`; Portuguese and Spanish have `one`,
 * `many`, `other`).
 */

/**
 * The languages of the learner interface, declared once: every learner strings table, the page language and the
 * catalogue's `locale` prop follow this list. The codes are two-letter: `zh` is Simplified Chinese, `pt` is
 * Brazilian Portuguese and `es` is Latin American Spanish. The region appears only at the edges (`INTL_LOCALE`,
 * `langTag`). The product landing has its own list (front/web/src/i18n/locales.ts).
 */
export const LEARNER_LOCALES = ["en", "pl", "zh", "pt", "es"] as const;

export type TrainingLocale = (typeof LEARNER_LOCALES)[number];

/** The `Intl` locale of each interface language, for the dates of the learner pages. */
export const INTL_LOCALE: Record<TrainingLocale, string> = { en: "en-GB", pl: "pl-PL", zh: "zh-CN", pt: "pt-BR", es: "es-419" };

/** The tag for a `lang` attribute: `pt` is `pt-BR` and `es` is `es-419`; any other value stays as it is. */
export const langTag = (locale: string): string => (locale === "pt" || locale === "es" ? INTL_LOCALE[locale] : locale);

export type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export interface TrainingStrings {
  // account summary
  accountTrainingLink: string;
  accountCertificatesLink: string;
  accountSkillsLink: string;
  accountTeamLink: string;
  /** `{n}` is replaced. */
  summaryDue: Plural;
  summaryOverdue: Plural;
  summaryCertificates: Plural;
  summarySkills: Plural;
  summaryNothingDue: string;
  // training page
  trainingTitle: string;
  trainingLead: string;
  requiredHeading: string;
  requiredEmpty: string;
  statusAssigned: string;
  statusDueSoon: string;
  /** `{n}` is replaced. */
  statusOverdue: Plural;
  statusCompleted: string;
  statusCancelled: string;
  /** `{date}` is replaced. */
  dueOn: string;
  noDueDate: string;
  /** `{date}` is replaced. */
  completedOn: string;
  start: string;
  cont: string;
  review: string;
  viewCertificate: string;
  /** A policy change gave this training again: `{policy}`, `{version}`, `{kind}` (the exam or the course) and `{summary}` are replaced. */
  policyChanged: string;
  policyKindExam: string;
  policyKindCourse: string;
  policyWhatChanged: string;
  pathsHeading: string;
  pathsEmpty: string;
  stepDone: string;
  stepAvailable: string;
  stepLocked: string;
  /** `{courses}` is replaced. */
  unlocksAfter: string;
  pathCompleted: string;
  /** `{done}` and `{total}` are replaced. */
  pathProgress: string;
  loadFailed: string;
  retry: string;
  // certificates
  certificatesHeading: string;
  certificatesEmpty: string;
  issued: string;
  validUntil: string;
  doesNotExpire: string;
  courseVersion: string;
  certValid: string;
  /** `{n}` is replaced. */
  certExpiring: Plural;
  certExpired: string;
  /** `{date}` is replaced. */
  certRevoked: string;
  download: string;
  /** `{title}` is replaced. */
  downloadLabel: string;
  verify: string;
  copyBadge: string;
  badgeCopied: string;
  badgeCopyFailed: string;
  badgeCodeLabel: string;
  // skills
  skillsTitle: string;
  skillsLead: string;
  skillsEmpty: string;
  skillsBrowse: string;
  /** `{date}` is replaced. */
  earnedOn: string;
  /** `{date}` is replaced. */
  lapsesOn: string;
  doesNotLapse: string;
  provenBy: string;
  skillsOther: string;
  // team
  teamTitle: string;
  teamLead: string;
  teamEmpty: string;
  filterLabel: string;
  filterAll: string;
  filterOverdue: string;
  filterApply: string;
  learner: string;
  course: string;
  status: string;
  due: string;
  teamOverdueFirst: string;
  // finish page
  finishCertificate: string;
  finishIssuedTo: string;
  finishPreview: string;
  finishPreviewNote: string;
  finishNotIssued: string;
  breadcrumbHome: string;
  // widget
  badgeLoading: string;
  badgeFailed: string;
  badgeUnknown: string;
  badgeMissingId: string;
  badgeHolder: string;
  badgeCourse: string;
  badgeIssued: string;
  badgeExpires: string;
  badgeRevokedOn: string;
  badgeVerifyLink: string;
  /** `{status}` and `{course}` are replaced. */
  badgeLabel: string;
}

const en: TrainingStrings = {
  accountTrainingLink: "My training",
  accountCertificatesLink: "Certificates",
  accountSkillsLink: "Skills",
  accountTeamLink: "My team",
  summaryDue: { one: "{n} training due this month", other: "{n} trainings due this month" },
  summaryOverdue: { one: "{n} training overdue", other: "{n} trainings overdue" },
  summaryCertificates: { one: "{n} certificate", other: "{n} certificates" },
  summarySkills: { one: "{n} skill", other: "{n} skills" },
  summaryNothingDue: "No required training is due.",
  trainingTitle: "My training",
  trainingLead: "Courses you were asked to complete, your learning paths and the certificates you earned.",
  requiredHeading: "Required training",
  requiredEmpty: "No required training. Courses you are asked to complete appear here.",
  statusAssigned: "Assigned",
  statusDueSoon: "Due soon",
  statusOverdue: { one: "Overdue by {n} day", other: "Overdue by {n} days" },
  statusCompleted: "Completed",
  statusCancelled: "Cancelled",
  dueOn: "Due {date}",
  noDueDate: "No due date",
  completedOn: "Completed {date}",
  start: "Start",
  cont: "Continue",
  review: "Review",
  viewCertificate: "View certificate",
  policyChanged: "Policy \"{policy}\" changed (version {version}). Your earlier certificate was replaced: {kind}.",
  policyKindExam: "take the exam",
  policyKindCourse: "retake the course",
  policyWhatChanged: "What changed: {summary}",
  pathsHeading: "Learning paths",
  pathsEmpty: "You are not on a learning path. Paths you are enrolled in appear here.",
  stepDone: "Done",
  stepAvailable: "Available",
  stepLocked: "Locked",
  unlocksAfter: "Unlocks after: {courses}",
  pathCompleted: "Path completed",
  pathProgress: "{done} of {total} steps done",
  loadFailed: "This could not be loaded right now.",
  retry: "Try again",
  certificatesHeading: "Certificates",
  certificatesEmpty: "No certificates yet. You receive one when you finish a course that issues certificates.",
  issued: "Issued",
  validUntil: "Valid until",
  doesNotExpire: "Does not expire",
  courseVersion: "Course version",
  certValid: "Valid",
  certExpiring: { one: "Expiring in {n} day", other: "Expiring in {n} days" },
  certExpired: "Expired",
  certRevoked: "Revoked on {date}",
  download: "Download PDF",
  downloadLabel: "Download the PDF of {title}",
  verify: "Verify",
  copyBadge: "Copy badge code",
  badgeCopied: "Badge code copied.",
  badgeCopyFailed: "Could not copy. Select the code below and copy it.",
  badgeCodeLabel: "Badge code to paste on your own page",
  skillsTitle: "My skills",
  skillsLead: "Skills confirmed by the courses you have completed. A skill lapses when the certificate that proves it does.",
  skillsEmpty: "No skills yet. Complete a course to earn its skills.",
  skillsBrowse: "Browse the courses",
  earnedOn: "Earned {date}",
  lapsesOn: "Lapses {date}",
  doesNotLapse: "Does not lapse",
  provenBy: "Proven by",
  skillsOther: "Other skills",
  teamTitle: "My team",
  teamLead: "Required training of the people who report to you. Overdue training comes first.",
  teamEmpty: "No training matches. People who report to you appear here once they have required training.",
  filterLabel: "Show",
  filterAll: "All",
  filterOverdue: "Overdue",
  filterApply: "Apply",
  learner: "Learner",
  course: "Course",
  status: "Status",
  due: "Due",
  teamOverdueFirst: "Sorted with overdue training first.",
  finishCertificate: "Your certificate",
  finishIssuedTo: "Issued to",
  finishPreview: "Certificate preview",
  finishPreviewNote: "Preview: finish every topic to receive it",
  finishNotIssued: "If this course issues a certificate, it appears under My training as soon as it is ready.",
  breadcrumbHome: "My learning",
  badgeLoading: "Checking the certificate…",
  badgeFailed: "The certificate could not be checked right now.",
  badgeUnknown: "This certificate id is not known.",
  badgeMissingId: "Add a certificate-id to show a certificate.",
  badgeHolder: "Holder",
  badgeCourse: "Course",
  badgeIssued: "Issued",
  badgeExpires: "Valid until",
  badgeRevokedOn: "Revoked on",
  badgeVerifyLink: "Verify this certificate",
  badgeLabel: "Certificate: {status}, {course}",
};

const pl: TrainingStrings = {
  accountTrainingLink: "Moje szkolenia",
  accountCertificatesLink: "Certyfikaty",
  accountSkillsLink: "Umiejętności",
  accountTeamLink: "Mój zespół",
  summaryDue: { one: "{n} szkolenie do ukończenia w tym miesiącu", few: "{n} szkolenia do ukończenia w tym miesiącu", many: "{n} szkoleń do ukończenia w tym miesiącu", other: "{n} szkolenia do ukończenia w tym miesiącu" },
  summaryOverdue: { one: "{n} szkolenie po terminie", few: "{n} szkolenia po terminie", many: "{n} szkoleń po terminie", other: "{n} szkolenia po terminie" },
  summaryCertificates: { one: "{n} certyfikat", few: "{n} certyfikaty", many: "{n} certyfikatów", other: "{n} certyfikatu" },
  summarySkills: { one: "{n} umiejętność", few: "{n} umiejętności", many: "{n} umiejętności", other: "{n} umiejętności" },
  summaryNothingDue: "Żadne obowiązkowe szkolenie nie czeka na ukończenie.",
  trainingTitle: "Moje szkolenia",
  trainingLead: "Kursy, które masz ukończyć, Twoje ścieżki nauki i zdobyte certyfikaty.",
  requiredHeading: "Szkolenia obowiązkowe",
  requiredEmpty: "Brak szkoleń obowiązkowych. Kursy, które masz ukończyć, pojawią się tutaj.",
  statusAssigned: "Przypisane",
  statusDueSoon: "Termin wkrótce",
  statusOverdue: { one: "Po terminie o {n} dzień", few: "Po terminie o {n} dni", many: "Po terminie o {n} dni", other: "Po terminie o {n} dnia" },
  statusCompleted: "Ukończone",
  statusCancelled: "Anulowane",
  dueOn: "Termin: {date}",
  noDueDate: "Bez terminu",
  completedOn: "Ukończono {date}",
  start: "Rozpocznij",
  cont: "Kontynuuj",
  review: "Powtórz",
  viewCertificate: "Zobacz certyfikat",
  policyChanged: "Polityka „{policy}” się zmieniła (wersja {version}). Twój wcześniejszy certyfikat został zastąpiony: {kind}.",
  policyKindExam: "rozwiąż egzamin",
  policyKindCourse: "przejdź kurs ponownie",
  policyWhatChanged: "Co się zmieniło: {summary}",
  pathsHeading: "Ścieżki nauki",
  pathsEmpty: "Nie jesteś na żadnej ścieżce nauki. Ścieżki, do których jesteś zapisany, pojawią się tutaj.",
  stepDone: "Ukończony",
  stepAvailable: "Dostępny",
  stepLocked: "Zablokowany",
  unlocksAfter: "Odblokuje się po: {courses}",
  pathCompleted: "Ścieżka ukończona",
  pathProgress: "Ukończone kroki: {done} z {total}",
  loadFailed: "Nie udało się teraz tego wczytać.",
  retry: "Spróbuj ponownie",
  certificatesHeading: "Certyfikaty",
  certificatesEmpty: "Nie masz jeszcze certyfikatów. Otrzymasz go po ukończeniu kursu, który go wydaje.",
  issued: "Wydany",
  validUntil: "Ważny do",
  doesNotExpire: "Bez daty ważności",
  courseVersion: "Wersja kursu",
  certValid: "Ważny",
  certExpiring: { one: "Wygasa za {n} dzień", few: "Wygasa za {n} dni", many: "Wygasa za {n} dni", other: "Wygasa za {n} dnia" },
  certExpired: "Wygasł",
  certRevoked: "Unieważniony {date}",
  download: "Pobierz PDF",
  downloadLabel: "Pobierz PDF: {title}",
  verify: "Zweryfikuj",
  copyBadge: "Skopiuj kod plakietki",
  badgeCopied: "Kod plakietki skopiowany.",
  badgeCopyFailed: "Nie udało się skopiować. Zaznacz kod poniżej i skopiuj go.",
  badgeCodeLabel: "Kod plakietki do wklejenia na własnej stronie",
  skillsTitle: "Moje umiejętności",
  skillsLead: "Umiejętności potwierdzone ukończonymi kursami. Umiejętność wygasa razem z certyfikatem, który ją potwierdza.",
  skillsEmpty: "Brak umiejętności. Ukończ kurs, aby je zdobyć.",
  skillsBrowse: "Przeglądaj kursy",
  earnedOn: "Zdobyta {date}",
  lapsesOn: "Wygasa {date}",
  doesNotLapse: "Nie wygasa",
  provenBy: "Potwierdzają ją",
  skillsOther: "Pozostałe umiejętności",
  teamTitle: "Mój zespół",
  teamLead: "Szkolenia obowiązkowe osób, które Ci podlegają. Zaległe są na początku.",
  teamEmpty: "Brak pasujących szkoleń. Osoby, które Ci podlegają, pojawią się tutaj, gdy będą miały szkolenia obowiązkowe.",
  filterLabel: "Pokaż",
  filterAll: "Wszystkie",
  filterOverdue: "Po terminie",
  filterApply: "Zastosuj",
  learner: "Uczestnik",
  course: "Kurs",
  status: "Status",
  due: "Termin",
  teamOverdueFirst: "Zaległe szkolenia są na początku.",
  finishCertificate: "Twój certyfikat",
  finishIssuedTo: "Wydany dla",
  finishPreview: "Podgląd certyfikatu",
  finishPreviewNote: "Podgląd: ukończ wszystkie tematy, aby go otrzymać",
  finishNotIssued: "Jeśli ten kurs wydaje certyfikat, pojawi się w sekcji Moje szkolenia, gdy tylko będzie gotowy.",
  breadcrumbHome: "Moja nauka",
  badgeLoading: "Sprawdzanie certyfikatu…",
  badgeFailed: "Nie udało się teraz sprawdzić certyfikatu.",
  badgeUnknown: "Nie znamy tego numeru certyfikatu.",
  badgeMissingId: "Dodaj certificate-id, aby pokazać certyfikat.",
  badgeHolder: "Posiadacz",
  badgeCourse: "Kurs",
  badgeIssued: "Wydany",
  badgeExpires: "Ważny do",
  badgeRevokedOn: "Unieważniony",
  badgeVerifyLink: "Zweryfikuj ten certyfikat",
  badgeLabel: "Certyfikat: {status}, {course}",
};

const zh: TrainingStrings = {
  accountTrainingLink: "我的培训",
  accountCertificatesLink: "证书",
  accountSkillsLink: "技能",
  accountTeamLink: "我的团队",
  summaryDue: { other: "本月有 {n} 项培训到期" },
  summaryOverdue: { other: "{n} 项培训已逾期" },
  summaryCertificates: { other: "{n} 份证书" },
  summarySkills: { other: "{n} 项技能" },
  summaryNothingDue: "没有到期的必修培训。",
  trainingTitle: "我的培训",
  trainingLead: "要求你完成的课程、你的学习路径和已获得的证书。",
  requiredHeading: "必修培训",
  requiredEmpty: "没有必修培训。要求你完成的课程会显示在这里。",
  statusAssigned: "已分配",
  statusDueSoon: "即将到期",
  statusOverdue: { other: "已逾期 {n} 天" },
  statusCompleted: "已完成",
  statusCancelled: "已取消",
  dueOn: "截止日期：{date}",
  noDueDate: "无截止日期",
  completedOn: "完成于 {date}",
  start: "开始",
  cont: "继续",
  review: "复习",
  viewCertificate: "查看证书",
  policyChanged: "政策“{policy}”已变更（第 {version} 版）。你之前的证书已被取代：{kind}。",
  policyKindExam: "请参加考试",
  policyKindCourse: "请重新学习课程",
  policyWhatChanged: "变更内容：{summary}",
  pathsHeading: "学习路径",
  pathsEmpty: "你没有加入任何学习路径。已加入的路径会显示在这里。",
  stepDone: "已完成",
  stepAvailable: "可学习",
  stepLocked: "未解锁",
  unlocksAfter: "完成以下课程后解锁：{courses}",
  pathCompleted: "路径已完成",
  pathProgress: "已完成 {done}/{total} 步",
  loadFailed: "暂时无法加载。",
  retry: "重试",
  certificatesHeading: "证书",
  certificatesEmpty: "还没有证书。完成会颁发证书的课程后即可获得。",
  issued: "颁发日期",
  validUntil: "有效期至",
  doesNotExpire: "长期有效",
  courseVersion: "课程版本",
  certValid: "有效",
  certExpiring: { other: "{n} 天后到期" },
  certExpired: "已过期",
  certRevoked: "已于 {date} 撤销",
  download: "下载 PDF",
  downloadLabel: "下载 PDF：{title}",
  verify: "验证",
  copyBadge: "复制徽章代码",
  badgeCopied: "徽章代码已复制。",
  badgeCopyFailed: "无法复制。请选中下方代码后手动复制。",
  badgeCodeLabel: "粘贴到你自己页面的徽章代码",
  skillsTitle: "我的技能",
  skillsLead: "由你完成的课程确认的技能。技能会随证明它的证书一同失效。",
  skillsEmpty: "还没有技能。完成课程即可获得相应技能。",
  skillsBrowse: "浏览课程",
  earnedOn: "获得于 {date}",
  lapsesOn: "{date} 失效",
  doesNotLapse: "长期有效",
  provenBy: "证明课程",
  skillsOther: "其他技能",
  teamTitle: "我的团队",
  teamLead: "向你汇报的人员的必修培训，逾期的排在前面。",
  teamEmpty: "没有符合条件的培训。向你汇报的人员有必修培训后会显示在这里。",
  filterLabel: "显示",
  filterAll: "全部",
  filterOverdue: "已逾期",
  filterApply: "应用",
  learner: "学员",
  course: "课程",
  status: "状态",
  due: "截止日期",
  teamOverdueFirst: "逾期培训排在最前。",
  finishCertificate: "你的证书",
  finishIssuedTo: "颁发给",
  finishPreview: "证书预览",
  finishPreviewNote: "预览：完成所有主题后即可获得",
  finishNotIssued: "如果此课程颁发证书，证书准备好后会立即出现在“我的培训”中。",
  breadcrumbHome: "我的学习",
  badgeLoading: "正在核验证书…",
  badgeFailed: "暂时无法核验证书。",
  badgeUnknown: "无此证书编号。",
  badgeMissingId: "请添加 certificate-id 以显示证书。",
  badgeHolder: "持有人",
  badgeCourse: "课程",
  badgeIssued: "颁发日期",
  badgeExpires: "有效期至",
  badgeRevokedOn: "撤销日期",
  badgeVerifyLink: "验证此证书",
  badgeLabel: "证书：{status}，{course}",
};

const pt: TrainingStrings = {
  accountTrainingLink: "Meus treinamentos",
  accountCertificatesLink: "Certificados",
  accountSkillsLink: "Habilidades",
  accountTeamLink: "Minha equipe",
  summaryDue: { one: "{n} treinamento com prazo neste mês", many: "{n} treinamentos com prazo neste mês", other: "{n} treinamentos com prazo neste mês" },
  summaryOverdue: { one: "{n} treinamento atrasado", many: "{n} treinamentos atrasados", other: "{n} treinamentos atrasados" },
  summaryCertificates: { one: "Certificados: {n}", many: "Certificados: {n}", other: "Certificados: {n}" },
  summarySkills: { one: "Habilidades: {n}", many: "Habilidades: {n}", other: "Habilidades: {n}" },
  summaryNothingDue: "Você não tem treinamento obrigatório pendente.",
  trainingTitle: "Meus treinamentos",
  trainingLead: "Cursos que você deve concluir, suas trilhas de aprendizagem e os certificados que você obteve.",
  requiredHeading: "Treinamentos obrigatórios",
  requiredEmpty: "Nenhum treinamento obrigatório. Os cursos que você deve concluir aparecem aqui.",
  statusAssigned: "Atribuído",
  statusDueSoon: "Vence em breve",
  statusOverdue: { one: "{n} dia de atraso", many: "{n} dias de atraso", other: "{n} dias de atraso" },
  statusCompleted: "Concluído",
  statusCancelled: "Cancelado",
  dueOn: "Prazo: {date}",
  noDueDate: "Sem prazo",
  completedOn: "Concluído em {date}",
  start: "Começar",
  cont: "Continuar",
  review: "Revisar",
  viewCertificate: "Ver certificado",
  policyChanged: "A política “{policy}” mudou (versão {version}). Seu certificado anterior foi substituído: {kind}.",
  policyKindExam: "faça a prova",
  policyKindCourse: "refaça o curso",
  policyWhatChanged: "O que mudou: {summary}",
  pathsHeading: "Trilhas de aprendizagem",
  pathsEmpty: "Você não está em nenhuma trilha de aprendizagem. As trilhas das quais você participa aparecem aqui.",
  stepDone: "Concluído",
  stepAvailable: "Disponível",
  stepLocked: "Bloqueado",
  unlocksAfter: "Desbloqueia ao concluir: {courses}",
  pathCompleted: "Trilha concluída",
  pathProgress: "Etapas concluídas: {done} de {total}",
  loadFailed: "Não foi possível carregar este conteúdo agora.",
  retry: "Tente novamente",
  certificatesHeading: "Certificados",
  certificatesEmpty: "Nenhum certificado ainda. Você recebe um ao concluir um curso que emite certificados.",
  issued: "Emitido",
  validUntil: "Válido até",
  doesNotExpire: "Não expira",
  courseVersion: "Versão do curso",
  certValid: "Válido",
  certExpiring: { one: "Expira em {n} dia", many: "Expira em {n} dias", other: "Expira em {n} dias" },
  certExpired: "Expirado",
  certRevoked: "Revogado em {date}",
  download: "Baixar PDF",
  downloadLabel: "Baixar o PDF de {title}",
  verify: "Verificar",
  copyBadge: "Copiar código do selo",
  badgeCopied: "Código do selo copiado.",
  badgeCopyFailed: "Não foi possível copiar. Selecione e copie o código abaixo.",
  badgeCodeLabel: "Código do selo para colar na sua própria página",
  skillsTitle: "Minhas habilidades",
  skillsLead: "Habilidades confirmadas pelos cursos que você concluiu. Uma habilidade expira quando expira o certificado que a comprova.",
  skillsEmpty: "Nenhuma habilidade ainda. Conclua um curso para obter as habilidades dele.",
  skillsBrowse: "Explorar os cursos",
  earnedOn: "Obtida em {date}",
  lapsesOn: "Expira em {date}",
  doesNotLapse: "Não expira",
  provenBy: "Comprovada por",
  skillsOther: "Outras habilidades",
  teamTitle: "Minha equipe",
  teamLead: "Treinamentos obrigatórios das pessoas que se reportam a você. Os treinamentos atrasados aparecem primeiro.",
  teamEmpty: "Nenhum treinamento encontrado. As pessoas que se reportam a você aparecem aqui quando tiverem treinamento obrigatório.",
  filterLabel: "Status",
  filterAll: "Todos",
  filterOverdue: "Atrasado",
  filterApply: "Aplicar",
  learner: "Aluno",
  course: "Curso",
  status: "Status",
  due: "Prazo",
  teamOverdueFirst: "Os treinamentos atrasados aparecem primeiro.",
  finishCertificate: "Seu certificado",
  finishIssuedTo: "Emitido para",
  finishPreview: "Prévia do certificado",
  finishPreviewNote: "Prévia: conclua todos os tópicos para recebê-lo",
  finishNotIssued: "Se este curso emitir um certificado, ele aparecerá em Meus treinamentos assim que estiver pronto.",
  breadcrumbHome: "Meu aprendizado",
  badgeLoading: "Verificando o certificado…",
  badgeFailed: "Não foi possível verificar o certificado agora.",
  badgeUnknown: "Este ID de certificado não foi encontrado.",
  badgeMissingId: "Adicione um certificate-id para exibir um certificado.",
  badgeHolder: "Titular",
  badgeCourse: "Curso",
  badgeIssued: "Emitido",
  badgeExpires: "Válido até",
  badgeRevokedOn: "Revogado em",
  badgeVerifyLink: "Verificar este certificado",
  badgeLabel: "Certificado: {status}, {course}",
};

const es: TrainingStrings = {
  accountTrainingLink: "Mis capacitaciones",
  accountCertificatesLink: "Certificados",
  accountSkillsLink: "Habilidades",
  accountTeamLink: "Mi equipo",
  summaryDue: { one: "{n} capacitación vence este mes", many: "{n} capacitaciones vencen este mes", other: "{n} capacitaciones vencen este mes" },
  summaryOverdue: { one: "{n} capacitación atrasada", many: "{n} capacitaciones atrasadas", other: "{n} capacitaciones atrasadas" },
  summaryCertificates: { one: "{n} certificado", many: "{n} certificados", other: "{n} certificados" },
  summarySkills: { one: "{n} habilidad", many: "{n} habilidades", other: "{n} habilidades" },
  summaryNothingDue: "No tienes capacitaciones obligatorias pendientes.",
  trainingTitle: "Mis capacitaciones",
  trainingLead: "Cursos que te asignaron, tus rutas de aprendizaje y los certificados que obtuviste.",
  requiredHeading: "Capacitaciones obligatorias",
  requiredEmpty: "No hay capacitaciones obligatorias. Los cursos que te asignen aparecerán aquí.",
  statusAssigned: "Asignada",
  statusDueSoon: "Vence pronto",
  statusOverdue: { one: "{n} día de retraso", many: "{n} días de retraso", other: "{n} días de retraso" },
  statusCompleted: "Completada",
  statusCancelled: "Cancelada",
  dueOn: "Fecha límite: {date}",
  noDueDate: "Sin fecha límite",
  completedOn: "Completada el {date}",
  start: "Comenzar",
  cont: "Continuar",
  review: "Repasar",
  viewCertificate: "Ver certificado",
  policyChanged: "La política “{policy}” cambió (versión {version}). Tu certificado anterior fue reemplazado: {kind}.",
  policyKindExam: "realiza el examen",
  policyKindCourse: "vuelve a tomar el curso",
  policyWhatChanged: "Qué cambió: {summary}",
  pathsHeading: "Rutas de aprendizaje",
  pathsEmpty: "No estás en ninguna ruta de aprendizaje. Las rutas en las que participes aparecerán aquí.",
  stepDone: "Completado",
  stepAvailable: "Disponible",
  stepLocked: "Bloqueado",
  unlocksAfter: "Se desbloquea al completar: {courses}",
  pathCompleted: "Ruta completada",
  pathProgress: "Pasos completados: {done} de {total}",
  loadFailed: "No se pudo cargar en este momento.",
  retry: "Inténtalo de nuevo",
  certificatesHeading: "Certificados",
  certificatesEmpty: "Todavía no tienes certificados. Recibirás uno al terminar un curso que emita certificados.",
  issued: "Emitido",
  validUntil: "Válido hasta",
  doesNotExpire: "No vence",
  courseVersion: "Versión del curso",
  certValid: "Válido",
  certExpiring: { one: "Vence en {n} día", many: "Vence en {n} días", other: "Vence en {n} días" },
  certExpired: "Vencido",
  certRevoked: "Revocado el {date}",
  download: "Descargar PDF",
  downloadLabel: "Descargar el PDF de {title}",
  verify: "Verificar",
  copyBadge: "Copiar código de la insignia",
  badgeCopied: "Código de la insignia copiado.",
  badgeCopyFailed: "No se pudo copiar. Selecciona el código de abajo y cópialo.",
  badgeCodeLabel: "Código de la insignia para pegar en tu propia página",
  skillsTitle: "Mis habilidades",
  skillsLead: "Habilidades confirmadas por los cursos que completaste. Una habilidad vence junto con el certificado que la acredita.",
  skillsEmpty: "Todavía no tienes habilidades registradas. Completa un curso para obtener las habilidades que acredita.",
  skillsBrowse: "Explorar los cursos",
  earnedOn: "Obtenida el {date}",
  lapsesOn: "Vence el {date}",
  doesNotLapse: "No vence",
  provenBy: "Acreditada por",
  skillsOther: "Otras habilidades",
  teamTitle: "Mi equipo",
  teamLead: "Capacitaciones obligatorias de las personas a tu cargo. Las capacitaciones atrasadas aparecen primero.",
  teamEmpty: "No hay capacitaciones que coincidan. Las personas a tu cargo aparecerán aquí cuando tengan capacitaciones obligatorias.",
  filterLabel: "Estado",
  filterAll: "Todos",
  filterOverdue: "Atrasada",
  filterApply: "Aplicar",
  learner: "Estudiante",
  course: "Curso",
  status: "Estado",
  due: "Fecha límite",
  teamOverdueFirst: "Las capacitaciones atrasadas aparecen primero.",
  finishCertificate: "Tu certificado",
  finishIssuedTo: "Otorgado a",
  finishPreview: "Vista previa del certificado",
  finishPreviewNote: "Vista previa: termina todos los temas para recibirlo",
  finishNotIssued: "Si este curso emite un certificado, aparecerá en Mis capacitaciones en cuanto esté listo.",
  breadcrumbHome: "Mi aprendizaje",
  badgeLoading: "Verificando el certificado…",
  badgeFailed: "No se pudo verificar el certificado en este momento.",
  badgeUnknown: "No se encontró este ID de certificado.",
  badgeMissingId: "Agrega un certificate-id para mostrar un certificado.",
  badgeHolder: "Titular",
  badgeCourse: "Curso",
  badgeIssued: "Emitido",
  badgeExpires: "Válido hasta",
  badgeRevokedOn: "Revocado el",
  badgeVerifyLink: "Verificar este certificado",
  badgeLabel: "Certificado: {status}, {course}",
};

const BY_LOCALE: Record<TrainingLocale, TrainingStrings> = { en, pl, zh, pt, es };

/** One of `LEARNER_LOCALES` when the language tag starts with that code (`pt-BR`, `es_MX`), else `en`. */
export function trainingLocale(lang: string | null | undefined): TrainingLocale {
  const code = (lang ?? "").toLowerCase().split(/[-_]/)[0] ?? "";
  return (LEARNER_LOCALES as readonly string[]).includes(code) ? (code as TrainingLocale) : "en";
}

export const trainingStrings = (lang: string | null | undefined): TrainingStrings => BY_LOCALE[trainingLocale(lang)];

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** Picks the plural form for `n` in the locale and fills `{n}`. */
export function plural(locale: TrainingLocale, forms: Plural, n: number): string {
  const rule = new Intl.PluralRules(locale).select(n);
  return fill(forms[rule] ?? forms.other, { n });
}

/** A date in the locale, always in UTC so server and browser agree. */
export function formatDate(locale: TrainingLocale, iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
