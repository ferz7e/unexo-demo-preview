type Role = "user" | "admin" | "founder";
type ContributionStatus = "active" | "suspended" | "deleted";
type ReportStatus = "pending" | "reviewing" | "resolved";
type AdPage = "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
type AdSlot = "sidebar" | "banner";
type AdContractStatus = "pending" | "active" | "expired" | "canceled";
type LogType = "userDeleted" | "userStrike" | "contributionDeleted" | "updateContributionStatus" | "other";

type DemoUser = {
  id: number;
  name: string;
  email: string;
  profilePhoto: string | null;
  role: Role;
  points: number;
  strikes: number;
};

type DemoContribution = {
  id: number;
  userId: number;
  title: string;
  description: string;
  url: string;
  typeId: number;
  facultyId: number;
  degreeId: number;
  yearId: number;
  subjectId: number;
  likesCount: number;
  downloadsCount: number;
  status: ContributionStatus;
  isActive: boolean;
  createdAt: string;
};

type DemoReport = {
  id: number;
  reporterId: number;
  userId: number;
  contributionId: number;
  reasonId: number;
  description: string;
  status: ReportStatus;
  createdAt: string;
};

type DemoAd = {
  id: number;
  page: AdPage;
  slot: AdSlot;
  order: number;
  imageDesktop: string | null;
  imageMobile: string | null;
  targetUrl: string | null;
  isActive: boolean;
  contractId: number | null;
  advertiserId: number | null;
  startDate: string | null;
  endDate: string | null;
  status: AdContractStatus | null;
  price: number | null;
  clicks: number | null;
  advertiserName: string | null;
  advertiserEmail: string | null;
  advertiserPhone: string | null;
};

type DemoLog = {
  id: number;
  type: LogType;
  userId: number | null;
  adminId: number | null;
  isSystem: boolean;
  createdAt: string;
};

type PageSelection = {
  page?: string;
};

type ContributionFilter = PageSelection & {
  type?: string;
  faculty?: string;
  degree?: string;
  academicYear?: string;
  subject?: string;
};

type AdminContributionFilter = PageSelection & {
  id?: string;
  status?: string;
};

type AdminUserFilter = PageSelection & {
  id?: string;
  strikes?: string;
};

type ReportFilter = PageSelection & {
  id?: string;
  contributionId?: string;
  reason?: string;
  reportStatus?: string;
};

type LogFilter = PageSelection & {
  id?: string;
  type?: string;
};

type AdFilter = {
  id?: string;
  page?: string;
};

const SESSION_KEY = "unexo-demo-session";
const DEMO_DELAY_MS = 180;

const staticData = {
  types: [
    { id: 1, name: "resumen" },
    { id: 2, name: "examen" },
    { id: 3, name: "ejercicio" },
    { id: 4, name: "apunte" },
    { id: 5, name: "guia" },
  ],
  faculties: [
    { id: 1, name: "Facultad de Ingeniería" },
    { id: 2, name: "Facultad de Ciencias Exactas, Físicas y Naturales" },
    { id: 3, name: "Facultad de Filosofía, Humanidades y Artes" },
  ],
  degrees: [
    { id: 1, name: "Ingeniería Civil", facultyId: 1 },
    { id: 2, name: "Bioingeniería", facultyId: 1 },
    { id: 3, name: "Licenciatura en Sistemas", facultyId: 2 },
    { id: 4, name: "Licenciatura en Biología", facultyId: 2 },
    { id: 5, name: "Profesorado en Historia", facultyId: 3 },
  ],
  years: [
    { id: 1, name: "1ro", degreeId: 1 },
    { id: 2, name: "2do", degreeId: 1 },
    { id: 3, name: "3ro", degreeId: 1 },
    { id: 4, name: "1ro", degreeId: 2 },
    { id: 5, name: "2do", degreeId: 2 },
    { id: 6, name: "1ro", degreeId: 3 },
    { id: 7, name: "2do", degreeId: 3 },
    { id: 8, name: "1ro", degreeId: 4 },
    { id: 9, name: "1ro", degreeId: 5 },
  ],
  subjects: [
    { id: 1, name: "Cálculo I", yearId: 1 },
    { id: 2, name: "Física I", yearId: 1 },
    { id: 3, name: "Estabilidad I", yearId: 2 },
    { id: 4, name: "Mecánica de Suelos", yearId: 3 },
    { id: 5, name: "Introducción a la Bioingeniería", yearId: 4 },
    { id: 6, name: "Biología", yearId: 5 },
    { id: 7, name: "Programación I", yearId: 6 },
    { id: 8, name: "Bases de Datos", yearId: 7 },
    { id: 9, name: "Botánica", yearId: 8 },
    { id: 10, name: "Historia Argentina", yearId: 9 },
  ],
};

const users: DemoUser[] = [
  {
    id: 1,
    name: "Unexo App",
    email: "founder@unexo.demo",
    profilePhoto: null,
    role: "founder",
    points: 9800,
    strikes: 0,
  },
  {
    id: 2,
    name: "Admin Demo",
    email: "admin@unexo.demo",
    profilePhoto: null,
    role: "admin",
    points: 1800,
    strikes: 0,
  },
  {
    id: 3,
    name: "Usuario Demo",
    email: "demo@unexo.demo",
    profilePhoto: null,
    role: "user",
    points: 420,
    strikes: 0,
  },
  {
    id: 4,
    name: "Estudiante Demo A",
    email: "estudiante-a@unexo.demo",
    profilePhoto: null,
    role: "user",
    points: 210,
    strikes: 1,
  },
  {
    id: 5,
    name: "Estudiante Demo B",
    email: "estudiante-b@unexo.demo",
    profilePhoto: null,
    role: "user",
    points: 640,
    strikes: 0,
  },
];

const contributions: DemoContribution[] = [
  {
    id: 1,
    userId: 1,
    title: "Guía de uso de Unexo para publicar aportes",
    description: "Material de referencia de la app con buenas prácticas para subir resúmenes, ejercicios y parciales.",
    url: "https://drive.google.com/",
    typeId: 5,
    facultyId: 1,
    degreeId: 1,
    yearId: 1,
    subjectId: 1,
    likesCount: 96,
    downloadsCount: 342,
    status: "active",
    isActive: true,
    createdAt: "2026-05-18T10:00:00.000Z",
  },
  {
    id: 2,
    userId: 3,
    title: "Resumen completo de Cálculo I: límites, derivadas e integrales",
    description: "Resumen ordenado por unidad, con ejemplos resueltos y formulas frecuentes para el primer parcial.",
    url: "https://drive.google.com/",
    typeId: 1,
    facultyId: 1,
    degreeId: 1,
    yearId: 1,
    subjectId: 1,
    likesCount: 41,
    downloadsCount: 118,
    status: "active",
    isActive: true,
    createdAt: "2026-05-22T13:45:00.000Z",
  },
  {
    id: 3,
    userId: 4,
    title: "Parcial resuelto de Física I con desarrollo paso a paso",
    description: "Incluye ejercicios de cinemática, dinámica y energía, con comentarios de errores comunes.",
    url: "https://drive.google.com/",
    typeId: 2,
    facultyId: 1,
    degreeId: 1,
    yearId: 1,
    subjectId: 2,
    likesCount: 27,
    downloadsCount: 79,
    status: "active",
    isActive: true,
    createdAt: "2026-05-28T16:30:00.000Z",
  },
  {
    id: 4,
    userId: 5,
    title: "Ejercicios de Programación I en TypeScript",
    description: "Colección de ejercicios introductorios con estructuras de control, arrays, objetos y funciones.",
    url: "https://drive.google.com/",
    typeId: 3,
    facultyId: 2,
    degreeId: 3,
    yearId: 6,
    subjectId: 7,
    likesCount: 64,
    downloadsCount: 151,
    status: "active",
    isActive: true,
    createdAt: "2026-06-01T09:10:00.000Z",
  },
  {
    id: 5,
    userId: 3,
    title: "Apunte de Bases de Datos: modelo relacional y SQL",
    description: "Tablas, claves, normalización y consultas SQL con ejemplos listos para practicar.",
    url: "https://drive.google.com/",
    typeId: 4,
    facultyId: 2,
    degreeId: 3,
    yearId: 7,
    subjectId: 8,
    likesCount: 52,
    downloadsCount: 97,
    status: "suspended",
    isActive: true,
    createdAt: "2026-05-12T19:00:00.000Z",
  },
  {
    id: 6,
    userId: 5,
    title: "Ficha de Historia Argentina: procesos del siglo XIX",
    description: "Linea de tiempo y conceptos clave para repasar antes del examen integrador.",
    url: "https://drive.google.com/",
    typeId: 1,
    facultyId: 3,
    degreeId: 5,
    yearId: 9,
    subjectId: 10,
    likesCount: 18,
    downloadsCount: 44,
    status: "active",
    isActive: true,
    createdAt: "2026-06-03T11:20:00.000Z",
  },
];

const reports: DemoReport[] = [
  {
    id: 1,
    reporterId: 3,
    userId: 4,
    contributionId: 3,
    reasonId: 2,
    description: "El enlace pide permisos y no se puede revisar el archivo.",
    status: "pending",
    createdAt: "2026-06-04T12:00:00.000Z",
  },
  {
    id: 2,
    reporterId: 5,
    userId: 3,
    contributionId: 5,
    reasonId: 1,
    description: "El aporte tiene contenido incompleto y confuso.",
    status: "reviewing",
    createdAt: "2026-06-05T15:15:00.000Z",
  },
];

let ads: DemoAd[] = [
  demoAd(1, "search", "sidebar", 1),
  demoAd(2, "search", "sidebar", 2),
  demoAd(3, "contribution", "sidebar", 1),
  demoAd(4, "contribution", "sidebar", 2),
  {
    ...demoAd(5, "dashboard", "banner", 1),
    targetUrl: "https://unexo.demo/anuncio",
    isActive: true,
    contractId: 1,
    advertiserId: 1,
    startDate: "2026-06-01T00:00:00.000Z",
    endDate: "2026-07-01T00:00:00.000Z",
    status: "active",
    price: 15000,
    clicks: 18,
    advertiserName: "Anunciante Demo",
    advertiserEmail: "anunciante@unexo.demo",
    advertiserPhone: null,
  },
];

const logs: DemoLog[] = [
  {
    id: 1,
    type: "updateContributionStatus",
    userId: 3,
    adminId: 2,
    isSystem: false,
    createdAt: "2026-06-05T16:00:00.000Z",
  },
  {
    id: 2,
    type: "userStrike",
    userId: 4,
    adminId: 2,
    isSystem: false,
    createdAt: "2026-06-04T18:30:00.000Z",
  },
  {
    id: 3,
    type: "other",
    userId: null,
    adminId: null,
    isSystem: true,
    createdAt: "2026-06-01T03:00:00.000Z",
  },
];

let notificationId = 4;
let notifications = [
  {
    id: 1,
    message: "Tu resumen de Cálculo I recibió nuevos likes.",
    notificationTypeId: 1,
    createdAt: new Date("2026-06-06T15:10:00.000Z"),
  },
  {
    id: 2,
    message: "Un aporte guardado fue actualizado por su autor.",
    notificationTypeId: 2,
    createdAt: new Date("2026-06-05T11:00:00.000Z"),
  },
  {
    id: 3,
    message: "Recordá revisar tus datos de donación en Cuenta.",
    notificationTypeId: 3,
    createdAt: new Date("2026-06-02T09:00:00.000Z"),
  },
];

const likedContributionIds = new Set<number>([2, 4]);
const savedContributionIds = new Set<number>([2, 4, 6]);
let downloadedContributionRecords = [
  { id: 1, contributionId: 2, downloadedAt: "2026-06-03T13:00:00.000Z" },
  { id: 2, contributionId: 4, downloadedAt: "2026-06-05T17:45:00.000Z" },
];

function demoAd(id: number, page: AdPage, slot: AdSlot, order: number): DemoAd {
  return {
    id,
    page,
    slot,
    order,
    imageDesktop: null,
    imageMobile: null,
    targetUrl: null,
    isActive: false,
    contractId: null,
    advertiserId: null,
    startDate: null,
    endDate: null,
    status: null,
    price: null,
    clicks: null,
    advertiserName: null,
    advertiserEmail: null,
    advertiserPhone: null,
  };
}

const wait = () => new Promise((resolve) => window.setTimeout(resolve, DEMO_DELAY_MS));
const toDate = (value: string | null) => (value ? new Date(value) : null);
const getUser = (id: number) => users.find((user) => user.id === id) ?? users[0];
const getType = (id: number) => staticData.types.find((type) => type.id === id) ?? staticData.types[0];
const getFaculty = (id: number) => staticData.faculties.find((faculty) => faculty.id === id) ?? staticData.faculties[0];
const getDegree = (id: number) => staticData.degrees.find((degree) => degree.id === id) ?? staticData.degrees[0];
const getYear = (id: number) => staticData.years.find((year) => year.id === id) ?? staticData.years[0];
const getSubject = (id: number) => staticData.subjects.find((subject) => subject.id === id) ?? staticData.subjects[0];

const cloneSessionUser = (user: DemoUser) => ({ ...user });

const currentSession = () => {
  const stored = window.localStorage.getItem(SESSION_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as DemoUser;
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
};

const setSession = (user: DemoUser | null) => {
  if (user) window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else window.localStorage.removeItem(SESSION_KEY);
};

const roleFromEmail = (email: string): Role => {
  const normalized = email.toLowerCase();
  if (normalized.includes("founder") || normalized.includes("fundador")) return "founder";
  if (normalized.includes("admin")) return "admin";
  return "user";
};

const userFromLogin = (emailValue: unknown) => {
  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "demo@unexo.demo";
  const existing = users.find((user) => user.email.toLowerCase() === email);
  if (existing) return existing;

  const role = roleFromEmail(email);
  const user: DemoUser = {
    id: users.length + 1,
    name: role === "founder" ? "Founder Demo" : role === "admin" ? "Admin Demo" : "Estudiante Demo",
    email,
    profilePhoto: null,
    role,
    points: role === "founder" ? 9800 : role === "admin" ? 1800 : 320,
    strikes: 0,
  };

  users.push(user);
  return user;
};

const paginate = <T,>(items: T[], selection: PageSelection = {}, defaultLimit = 50) => {
  const page = Math.max(Number(selection.page ?? 1), 1);
  const limit = defaultLimit;
  const start = (page - 1) * limit;

  return {
    data: items.slice(start, start + limit),
    meta: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
};

const contributionDetail = (contribution: DemoContribution) => {
  const author = getUser(contribution.userId);

  return {
    id: contribution.id,
    title: contribution.title,
    description: contribution.description,
    createdAt: new Date(contribution.createdAt),
    likesCount: contribution.likesCount,
    downloadsCount: contribution.downloadsCount,
    status: contribution.status,
    type: getType(contribution.typeId),
    faculty: getFaculty(contribution.facultyId),
    degree: getDegree(contribution.degreeId),
    academicYear: getYear(contribution.yearId),
    subject: getSubject(contribution.subjectId),
    user: {
      id: author.id,
      name: author.name,
      profilePhoto: author.profilePhoto,
      role: author.role,
    },
  };
};

const contributionCard = (contribution: DemoContribution) => {
  const author = getUser(contribution.userId);

  return {
    id: contribution.id,
    title: contribution.title,
    user: {
      name: author.name,
      profilePhoto: author.profilePhoto,
      role: author.role,
    },
    facultyId: contribution.facultyId,
    likesCount: contribution.likesCount,
    downloadsCount: contribution.downloadsCount,
    isOpen: contribution.status === "active" && contribution.isActive,
  };
};

const userContribution = (contribution: DemoContribution) => ({
  id: contribution.id,
  title: contribution.title,
  description: contribution.description,
  url: contribution.url,
  status: contribution.status,
  isActive: contribution.isActive,
  likesCount: contribution.likesCount,
  downloadsCount: contribution.downloadsCount,
  createdAt: new Date(contribution.createdAt),
});

const adminContribution = (contribution: DemoContribution) => {
  const author = getUser(contribution.userId);

  return {
    id: contribution.id,
    title: contribution.title,
    description: contribution.description,
    url: contribution.url,
    status: contribution.status,
    user: {
      name: author.name,
      role: author.role,
    },
    likesCount: contribution.likesCount,
    downloadsCount: contribution.downloadsCount,
  };
};

const savedContribution = (contribution: DemoContribution) => ({
  id: contribution.id,
  userId: currentSession()?.id ?? 3,
  contributionId: contribution.id,
  savedAt: new Date("2026-06-06T10:00:00.000Z"),
  contribution: {
    title: contribution.title,
    description: contribution.description,
    status: contribution.status,
    type: { name: getType(contribution.typeId).name },
    user: { name: getUser(contribution.userId).name },
  },
});

const downloadedContribution = (record: (typeof downloadedContributionRecords)[number]) => {
  const contribution = contributions.find((item) => item.id === record.contributionId) ?? contributions[0];
  const author = getUser(contribution.userId);

  return {
    id: record.id,
    userId: currentSession()?.id ?? 3,
    contributionId: contribution.id,
    downloadedAt: new Date(record.downloadedAt),
    contribution: {
      title: contribution.title,
      description: contribution.description,
      url: contribution.url,
      status: contribution.status,
      type: { name: getType(contribution.typeId).name },
      user: {
        name: author.name,
      },
    },
  };
};

const adminUser = (user: DemoUser) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  strikes: user.strikes,
  points: user.points,
  _count: {
    contributions: contributions.filter((contribution) => contribution.userId === user.id).length,
    likesOnContributions: Math.floor(user.points / 20),
    downloads: Math.floor(user.points / 15),
  },
});

const reportRow = (report: DemoReport) => {
  const contribution = contributions.find((item) => item.id === report.contributionId) ?? contributions[0];
  const reportedUser = getUser(report.userId);

  return {
    ...report,
    createdAt: new Date(report.createdAt),
    userStrikes: reportedUser.strikes,
    contributionUrl: contribution.url,
    contributionStatus: contribution.status,
  };
};

const publicAd = (ad: DemoAd) => ({
  page: ad.page,
  slot: ad.slot,
  order: ad.order,
  imageDesktop: ad.imageDesktop,
  imageMobile: ad.imageMobile,
  targetUrl: ad.targetUrl,
  adStatus: ad.status,
});

const founderAd = (ad: DemoAd) => ({
  ...ad,
  startDate: toDate(ad.startDate),
  endDate: toDate(ad.endDate),
});

const filterVisibleContributions = (selection: ContributionFilter) => {
  const type = Number(selection.type || 0);
  const faculty = Number(selection.faculty || 0);
  const degree = Number(selection.degree || 0);
  const academicYear = Number(selection.academicYear || 0);
  const subject = Number(selection.subject || 0);

  return contributions
    .filter((item) => item.status === "active" && item.isActive)
    .filter((item) => !type || item.typeId === type)
    .filter((item) => !faculty || item.facultyId === faculty)
    .filter((item) => !degree || item.degreeId === degree)
    .filter((item) => !academicYear || item.yearId === academicYear)
    .filter((item) => !subject || item.subjectId === subject)
    .map(contributionCard);
};

export const demoAuth = {
  async logout() {
    await wait();
    setSession(null);
  },

  async getSession() {
    await wait();
    return currentSession();
  },

  async register(data: { name: string; email: string }) {
    await wait();
    const user = userFromLogin(data.email);
    user.name = data.name;
    return { id: user.id };
  },

  async sendVerification(_id?: string) {
    void _id;
    await wait();
  },

  async verifyRegister(_id?: string, _token?: string) {
    void _id;
    void _token;
    await wait();
  },

  async recoverPassword(_data?: unknown) {
    void _data;
    await wait();
  },

  async resetPassword(_data?: unknown) {
    void _data;
    await wait();
  },

  async login(data: { email: string }) {
    await wait();
    const user = userFromLogin(data.email);
    setSession(user);
    return cloneSessionUser(user);
  },
};

export const demoData = {
  async getStaticData() {
    await wait();
    return staticData;
  },
};

export const demoContributions = {
  async getById(id: string) {
    await wait();
    const contribution = contributions.find((item) => item.id === Number(id)) ?? contributions[0];
    return contributionDetail(contribution);
  },

  async getUserContributions(page = 1) {
    await wait();
    const session = currentSession();
    const own = contributions.filter((item) => !session || item.userId === session.id);
    return paginate((own.length ? own : contributions).map(userContribution), { page: String(page) });
  },

  async remove(id: number | null) {
    await wait();
    const contribution = contributions.find((item) => item.id === id);
    if (contribution) contribution.status = "deleted";
  },

  async create(data: {
    title: string;
    description: string;
    url: string;
    typeId: number;
    facultyId: number;
    degreeId: number;
    yearId: number;
    subjectId: number;
  }) {
    await wait();
    const session = currentSession() ?? users[2];
    const contribution: DemoContribution = {
      id: Math.max(...contributions.map((item) => item.id)) + 1,
      userId: session.id,
      title: data.title,
      description: data.description,
      url: data.url,
      typeId: data.typeId,
      facultyId: data.facultyId,
      degreeId: data.degreeId,
      yearId: data.yearId,
      subjectId: data.subjectId,
      likesCount: 0,
      downloadsCount: 0,
      status: "active",
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    contributions.unshift(contribution);
    notifications.unshift({
      id: notificationId++,
      message: "Tu aporte fue publicado correctamente en la demo.",
      notificationTypeId: 1,
      createdAt: new Date(),
    });
  },

  async update(data: { title: string; description: string; isActive: boolean; url: string }, id: string) {
    await wait();
    const contribution = contributions.find((item) => item.id === Number(id));
    if (!contribution) return;
    contribution.title = data.title;
    contribution.description = data.description;
    contribution.url = data.url;
    contribution.isActive = data.isActive;
  },

  async updateStatus(data: { status: ContributionStatus }, id: string) {
    await wait();
    const contribution = contributions.find((item) => item.id === Number(id));
    if (contribution) contribution.status = data.status;
  },
};

export const demoFilters = {
  async getContributions(selection: ContributionFilter) {
    await wait();
    return paginate(filterVisibleContributions(selection), selection);
  },

  async getAdminContributions(selection: AdminContributionFilter) {
    await wait();
    let items = contributions.map(adminContribution);
    const id = Number(selection.id || 0);
    if (id) items = items.filter((item) => item.id === id);
    if (selection.status) items = items.filter((item) => item.status === selection.status);
    return paginate(items, selection);
  },

  async getAdminUsers(selection: AdminUserFilter) {
    await wait();
    let items = users.map(adminUser);
    const id = Number(selection.id || 0);
    if (id) items = items.filter((item) => item.id === id);
    if (selection.strikes !== undefined && selection.strikes !== "") {
      items = items.filter((item) => item.strikes === Number(selection.strikes));
    }
    return paginate(items, selection);
  },

  async getReports(selection: ReportFilter) {
    await wait();
    let items = reports.map(reportRow);
    const id = Number(selection.id || 0);
    const contributionId = Number(selection.contributionId || 0);
    const reason = Number(selection.reason || 0);
    if (id) items = items.filter((item) => item.id === id);
    if (contributionId) items = items.filter((item) => item.contributionId === contributionId);
    if (reason) items = items.filter((item) => item.reasonId === reason);
    if (selection.reportStatus) items = items.filter((item) => item.status === selection.reportStatus);
    return paginate(items, selection);
  },

  async getLogs(selection: LogFilter) {
    await wait();
    let items = logs.map((log) => ({ ...log, createdAt: new Date(log.createdAt) }));
    const id = Number(selection.id || 0);
    if (id) items = items.filter((item) => item.id === id);
    if (selection.type) items = items.filter((item) => item.type === selection.type);
    return paginate(items, selection);
  },

  async getAds(selection: AdFilter) {
    await wait();
    let items = ads.map(founderAd);
    const id = Number(selection.id || 0);
    if (id) items = items.filter((item) => item.id === id);
    if (selection.page) items = items.filter((item) => item.page === selection.page);
    return items;
  },
};

export const demoLikes = {
  async getStatus(id: number) {
    await wait();
    return likedContributionIds.has(id);
  },

  async toggle(id: number) {
    await wait();
    const contribution = contributions.find((item) => item.id === id);
    if (likedContributionIds.has(id)) {
      likedContributionIds.delete(id);
      if (contribution) contribution.likesCount = Math.max(contribution.likesCount - 1, 0);
    } else {
      likedContributionIds.add(id);
      if (contribution) contribution.likesCount += 1;
    }
  },
};

export const demoSavedContributions = {
  async getStatus(id: number) {
    await wait();
    return savedContributionIds.has(id);
  },

  async toggle(id: number) {
    await wait();
    if (savedContributionIds.has(id)) savedContributionIds.delete(id);
    else savedContributionIds.add(id);
  },

  async list(page = 1) {
    await wait();
    const items = [...savedContributionIds]
      .map((id) => contributions.find((contribution) => contribution.id === id))
      .filter((contribution): contribution is DemoContribution => Boolean(contribution))
      .map(savedContribution);
    return paginate(items, { page: String(page) });
  },

  async remove(id: number) {
    await wait();
    savedContributionIds.delete(id);
  },
};

export const demoDownloads = {
  async getUrl(id: number) {
    await wait();
    const contribution = contributions.find((item) => item.id === id) ?? contributions[0];
    contribution.downloadsCount += 1;
    if (!downloadedContributionRecords.some((record) => record.contributionId === id)) {
      downloadedContributionRecords.unshift({
        id: Math.max(0, ...downloadedContributionRecords.map((record) => record.id)) + 1,
        contributionId: id,
        downloadedAt: new Date().toISOString(),
      });
    }
    return contribution.url;
  },

  async list(page = 1) {
    await wait();
    return paginate(downloadedContributionRecords.map(downloadedContribution), { page: String(page) });
  },

  async remove(id: number) {
    await wait();
    downloadedContributionRecords = downloadedContributionRecords.filter((record) => record.id !== id);
  },
};

export const demoAds = {
  async listPublic() {
    await wait();
    return ads.map(publicAd);
  },

  async update(data: { imageDesktop: string | null; imageMobile: string | null; targetUrl: string | null; isActive: boolean }, id: number) {
    await wait();
    ads = ads.map((ad) => (ad.id === id ? { ...ad, ...data } : ad));
  },

  async createContract(id: number, data: { advertiserId: number; price: number }) {
    await wait();
    const ad = ads.find((item) => item.id === id);
    if (!ad) return;
    ad.contractId = ad.contractId ?? id + 100;
    ad.advertiserId = data.advertiserId;
    ad.price = data.price;
    ad.status = "pending";
    ad.startDate = new Date().toISOString();
    ad.endDate = "2026-07-01T00:00:00.000Z";
    ad.advertiserName = ad.advertiserName ?? "Anunciante demo";
    ad.advertiserEmail = ad.advertiserEmail ?? "anunciante@unexo.demo";
    ad.advertiserPhone = ad.advertiserPhone ?? null;
  },

  async updateContract(id: number, data: { status?: AdContractStatus; price?: number }) {
    await wait();
    const ad = ads.find((item) => item.id === id);
    if (!ad) return;
    if (data.status) ad.status = data.status;
    if (typeof data.price === "number") ad.price = data.price;
  },

  async extendContract(id: number) {
    await wait();
    const ad = ads.find((item) => item.id === id);
    if (!ad) return;
    ad.status = "active";
    ad.endDate = "2026-08-01T00:00:00.000Z";
  },
};

export const demoAdmin = {
  async listAdmins() {
    await wait();
    return users
      .filter((user) => user.role === "admin" || user.role === "founder")
      .map((user) => ({
        id: user.id,
        email: user.email,
        name: user.name,
        logsCount: logs.filter((log) => log.adminId === user.id).length,
      }));
  },
};

export const demoStats = {
  async getFounderStats() {
    await wait();
    return {
      users: {
        totalClients: users.length,
        totalUsers: users.filter((user) => user.role === "user").length,
        totalAdmins: users.filter((user) => user.role === "admin").length,
        totalFounders: users.filter((user) => user.role === "founder").length,
        totalActiveUsers: users.length,
        newUsersLast7Days: 3,
        newUsersLast30Days: users.length,
      },
      contributions: {
        totalContributions: contributions.length,
        totalActiveContributions: contributions.filter((item) => item.status === "active").length,
        totalSuspendedContributions: contributions.filter((item) => item.status === "suspended").length,
        totalDeletedContributions: contributions.filter((item) => item.status === "deleted").length,
        contributionsByFaculty: staticData.faculties.map((faculty) => ({
          facultyId: faculty.id,
          count: contributions.filter((item) => item.facultyId === faculty.id).length,
        })),
        contributionsByType: staticData.types.map((type) => ({
          typeId: type.id,
          count: contributions.filter((item) => item.typeId === type.id).length,
        })),
        recentContributions7: 4,
        recentContributions30: contributions.length,
        newContributionsLast7Days: 4,
        newContributionsLast30Days: contributions.length,
      },
      downloads: {
        totalDownloads: contributions.reduce((sum, contribution) => sum + contribution.downloadsCount, 0),
        downloadsLast7Days: 84,
        downloadsLast30Days: 312,
      },
      reports: {
        totalReports: reports.length,
        reportsPending: reports.filter((report) => report.status === "pending").length,
        reportsReviewing: reports.filter((report) => report.status === "reviewing").length,
        reportsResolved: reports.filter((report) => report.status === "resolved").length,
      },
    };
  },

  async getUserStats(id: number) {
    await wait();
    const user = getUser(id);
    return {
      points: user.points,
      strikes: user.strikes,
      contributionsUploaded: contributions.filter((item) => item.userId === user.id).length,
      contributionsSaved: savedContributionIds.size,
      contributionsDownloaded: downloadedContributionRecords.length,
    };
  },
};

export const demoNotifications = {
  async list() {
    await wait();
    return notifications;
  },

  async hide(id: string) {
    await wait();
    notifications = notifications.filter((notification) => notification.id !== Number(id));
  },
};

export const demoReports = {
  async create(data: { id: number; description: string; reason: number }) {
    await wait();
    const contribution = contributions.find((item) => item.id === data.id) ?? contributions[0];
    const session = currentSession() ?? users[2];
    reports.unshift({
      id: Math.max(0, ...reports.map((report) => report.id)) + 1,
      reporterId: session.id,
      userId: contribution.userId,
      contributionId: contribution.id,
      reasonId: data.reason,
      description: data.description,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  },

  async updateStatus(data: { status: ReportStatus }, id: string) {
    await wait();
    const report = reports.find((item) => item.id === Number(id));
    if (report) report.status = data.status;
  },
};

export const demoUsers = {
  async updateName(data: { name: string }) {
    await wait();
    const session = currentSession() ?? users[2];
    session.name = data.name;
    const realUser = users.find((user) => user.id === session.id);
    if (realUser) realUser.name = data.name;
    setSession(session);
    return cloneSessionUser(session);
  },

  async updatePassword(_data?: unknown) {
    void _data;
    await wait();
  },

  async deleteOwnAccount() {
    await wait();
    setSession(null);
  },

  async deleteByAdmin(id: number | null) {
    await wait();
    const user = users.find((item) => item.id === id);
    if (user && user.role !== "founder") user.role = "user";
  },

  async addStrike(id: number | null) {
    await wait();
    const user = getUser(Number(id));
    user.strikes = Math.min(user.strikes + 1, 3);
  },

  async removeStrike(id: number | null) {
    await wait();
    const user = getUser(Number(id));
    user.strikes = Math.max(user.strikes - 1, 0);
  },

  async updatePoints(id: number, points: number) {
    await wait();
    getUser(id).points = points;
  },

  async addAdminRole(email: string) {
    await wait();
    const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (user && user.role !== "founder") user.role = "admin";
  },

  async removeAdminRole(email: string) {
    await wait();
    const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (user && user.role !== "founder") user.role = "user";
  },

  async toggleBannedEmail(_data?: unknown) {
    void _data;
    await wait();
  },
};
