/**
 * Contrato de la API pública de credencial.
 * El fetch vive en el frontmatter de la página, no aquí.
 */

export type CredencialSection = {
  eyebrow?: string;
  lines?: string[];
  title?: string;
  sub?: string;
  text?: string;
  words?: string[];
  pills?: string[];
  kicker?: string;
  kick?: string;
  prefix?: string;
  brand?: string;
  verb?: string;
  team?: string;
};

export type CredencialService = { n: string; t: string; d: string; tags: string[]; image: string; video: string };
export type CredencialCard = { icon: string; title: string[]; text: string };
export type CredencialGeneramos = { n: string; icon: string; title: string; text: string };
export type CredencialStat = { icon: string; count: number; prefix: string; suffix: string; label: string };
export type CredencialCaso = { name: string; meta: string };
export type CredencialStep = { n: string; icon: string; title: string; text: string };
export type CredencialPartner = { icon: string; title: string; span: string; text: string };
export type CredencialNamed = { icon: string; title: string; text: string };
export type CredencialEco = { n: string; title: string; text: string };
export type CredencialTool = { name: string; icon: string };

export type Credencial = {
  version: number;
  siteMeta: {
    title: string;
    description: string;
    brand: string;
    cities: string;
    url: string;
  };
  sections: Record<string, CredencialSection>;
  introPainCards: string[];
  services: CredencialService[];
  enfoqueCards: CredencialCard[];
  generamosCards: CredencialGeneramos[];
  resultadosStats: CredencialStat[];
  casos: CredencialCaso[];
  procesoSteps: CredencialStep[];
  designSteps: string[];
  partnersItems: CredencialPartner[];
  syncTools: CredencialNamed[];
  ecoList: CredencialEco[];
  tools: CredencialTool[];
  brands: string[];
};

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return value as Record<string, unknown>;
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function asTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item) => asTags(item));
  }
  if (typeof value !== 'string') return [];
  return value.split(/\s*,\s*/).map((tag) => tag.trim()).filter(Boolean);
}

function asNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/**
 * https:// se usa tal cual.
 * Una ruta que empieza por / se sirve desde este sitio (public/).
 * fadlatam.com responde 404 a estos archivos; en producción el host es credenciales.fadlatam.com.
 */
export function credencialAssetUrl(url: string): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('/')) return url;
  return url;
}

function asSection(value: unknown): CredencialSection {
  const row = asRecord(value);
  const section: CredencialSection = {};
  if (typeof row.eyebrow === 'string') section.eyebrow = row.eyebrow;
  if (Array.isArray(row.lines)) section.lines = asStringList(row.lines);
  if (typeof row.title === 'string') section.title = row.title;
  if (typeof row.sub === 'string') section.sub = row.sub;
  if (typeof row.text === 'string') section.text = row.text;
  if (Array.isArray(row.words)) section.words = asStringList(row.words);
  if (Array.isArray(row.pills)) section.pills = asStringList(row.pills);
  if (typeof row.kicker === 'string') section.kicker = row.kicker;
  if (typeof row.kick === 'string') section.kick = row.kick;
  if (typeof row.prefix === 'string') section.prefix = row.prefix;
  if (typeof row.brand === 'string') section.brand = row.brand;
  if (typeof row.verb === 'string') section.verb = row.verb;
  if (typeof row.team === 'string') section.team = row.team;
  return section;
}

/** Normaliza el JSON de la API. No inventa textos: lo que falte queda vacío. */
export function normalizeCredencial(body: unknown): Credencial | null {
  const raw = asRecord(body);
  if (!Object.keys(raw).length) return null;

  const meta = asRecord(raw.siteMeta);
  const sectionsRaw = asRecord(raw.sections);
  const sections: Record<string, CredencialSection> = {};
  for (const key of Object.keys(sectionsRaw)) {
    sections[key] = asSection(sectionsRaw[key]);
  }

  return {
    version: asNumber(raw.version),
    siteMeta: {
      title: asString(meta.title),
      description: asString(meta.description),
      brand: asString(meta.brand),
      cities: asString(meta.cities),
      url: asString(meta.url),
    },
    sections,
    introPainCards: asStringList(raw.introPainCards),
    services: Array.isArray(raw.services)
      ? raw.services.map((item) => {
          const row = asRecord(item);
          return {
            n: asString(row.n),
            t: asString(row.t),
            d: asString(row.d),
            tags: asTags(row.tags),
            image: credencialAssetUrl(asString(row.image)),
            video: credencialAssetUrl(asString(row.video)),
          };
        })
      : [],
    enfoqueCards: Array.isArray(raw.enfoqueCards)
      ? raw.enfoqueCards.map((item) => {
          const row = asRecord(item);
          return { icon: asString(row.icon), title: asStringList(row.title), text: asString(row.text) };
        })
      : [],
    generamosCards: Array.isArray(raw.generamosCards)
      ? raw.generamosCards.map((item) => {
          const row = asRecord(item);
          return { n: asString(row.n), icon: asString(row.icon), title: asString(row.title), text: asString(row.text) };
        })
      : [],
    resultadosStats: Array.isArray(raw.resultadosStats)
      ? raw.resultadosStats.map((item) => {
          const row = asRecord(item);
          return {
            icon: asString(row.icon),
            count: asNumber(row.count),
            prefix: asString(row.prefix),
            suffix: asString(row.suffix),
            label: asString(row.label),
          };
        })
      : [],
    casos: Array.isArray(raw.casos)
      ? raw.casos.map((item) => {
          const row = asRecord(item);
          return { name: asString(row.name), meta: asString(row.meta) };
        })
      : [],
    procesoSteps: Array.isArray(raw.procesoSteps)
      ? raw.procesoSteps.map((item) => {
          const row = asRecord(item);
          return { n: asString(row.n), icon: asString(row.icon), title: asString(row.title), text: asString(row.text) };
        })
      : [],
    designSteps: asStringList(raw.designSteps),
    partnersItems: Array.isArray(raw.partnersItems)
      ? raw.partnersItems.map((item) => {
          const row = asRecord(item);
          return { icon: asString(row.icon), title: asString(row.title), span: asString(row.span), text: asString(row.text) };
        })
      : [],
    syncTools: Array.isArray(raw.syncTools)
      ? raw.syncTools.map((item) => {
          const row = asRecord(item);
          return { icon: asString(row.icon), title: asString(row.title), text: asString(row.text) };
        })
      : [],
    ecoList: Array.isArray(raw.ecoList)
      ? raw.ecoList.map((item) => {
          const row = asRecord(item);
          return { n: asString(row.n), title: asString(row.title), text: asString(row.text) };
        })
      : [],
    tools: Array.isArray(raw.tools)
      ? raw.tools.map((item) => {
          const row = asRecord(item);
          return { name: asString(row.name), icon: credencialAssetUrl(asString(row.icon)) };
        })
      : [],
    brands: asStringList(raw.brands).map(credencialAssetUrl),
  };
}
