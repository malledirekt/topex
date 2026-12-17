// Markdown-Fassungen der Seiten für KI-Assistenten (LLMs).
// Werden beim Build aus denselben Daten erzeugt wie die HTML-Seiten:
//   /index.md, /en/index.md, /service/<slug>.md, /en/service/<slug>.md, /impressum.md
// und zusammengefasst in /llms-full.txt.
import { site, services, industries, workflow, partner, partners, faqs, mail } from '../data/site';
import { servicePages, type SubPage } from '../data/pages';
import { servicesEn, industriesEn, workflowEn, partnerScopeEn, faqsEn, servicePagesEn } from '../data/en';
import { homeText } from '../data/home';
import { ui, serviceHref, type Lang } from '../i18n';

const u = (p: string) => site.url + p;
const join = (lines: (string | false | undefined)[]) => lines.filter((l) => l !== false && l !== undefined).join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';

/** Pfad der Markdown-Fassung zu einer HTML-Seite (oder null, wenn es keine gibt) */
export const markdownPath = (pathname: string): string | null => {
  if (pathname === '/' || pathname === '/en/') return pathname + 'index.md';
  if (/^\/(en\/)?service\/[^/]+\/$/.test(pathname) || pathname === '/impressum/') return pathname.replace(/\/$/, '.md');
  return null;
};

const contactBlock = (lang: Lang) => {
  const t = ui[lang];
  const en = lang === 'en';
  return [
    `## ${en ? 'Contact' : 'Kontakt'}`,
    '',
    `- ${t.phone}: ${site.phoneDisplay}`,
    ...site.emails.map((e) => `- ${en ? emailLabelEn[e.key] : e.label}: ${e.address}`),
    `- ${en ? 'Company address (orders, invoices, mail)' : 'Firmenadresse (Bestellungen, Rechnungen, Post)'}: ${site.legalName}, ${site.address.street}, ${site.address.zip} ${site.address.city}, ${en ? 'Germany' : 'Deutschland'}`,
    `- ${en ? 'Office, delivery, pickup and repair shipments' : 'Büro, Lieferung, Abholung und Einsendung von Reparaturen'}: ${site.office.street}, ${site.office.zip} ${site.office.city}, ${en ? 'Germany' : 'Deutschland'}`,
    `- ${en ? (site.forms ? 'Contact form' : 'Contact') : (site.forms ? 'Kontaktformular' : 'Kontakt')}: ${u(en ? '/en/#kontakt' : '/#kontakt')}`,
    `- ${en ? 'Repair request' : 'Reparatur-Anfrage'}: ${u(serviceHref(lang, 'reparatur-anfrage'))}`,
  ];
};
const emailLabelEn: Record<string, string> = {
  info: 'General', service: 'Technical inquiries / service', order: 'Commercial inquiries / orders',
  invoice: 'Invoices', accounting: 'Reminders / payment advice / accounting questions', purchasing: 'Purchasing',
};

export function homeMarkdown(lang: Lang): string {
  const en = lang === 'en';
  const h = homeText[lang];
  const svc = en ? servicesEn : services;
  const ind = en ? industriesEn : industries;
  const wf = en ? workflowEn : workflow;
  const fq = en ? faqsEn : faqs;
  return join([
    `# ${h.title}`,
    '',
    `> ${h.description}`,
    '',
    `${h.heroH.join(' ')} ${h.heroText}`,
    '',
    `## ${h.servicesH} ${h.servicesAccent}`,
    '',
    `${h.servicesTextA}Buday (${partner.url})${h.servicesTextB}`,
    '',
    ...svc.flatMap((s) => [
      `### ${s.title}`,
      '',
      `${s.claim} ${s.text}`,
      '',
      ...s.items.map((i) => `- ${i}`),
      '',
      `${s.cta}: ${s.external ? s.href : u(s.href)}`,
      '',
    ]),
    `## ${h.budayLabel}: ${h.budayH} ${h.budayAccent}`,
    '',
    h.budayText,
    '',
    ...h.budayItems.map((i) => `- ${i}`),
    '',
    `${h.budayCta}: ${partner.url}`,
    '',
    `## ${h.industriesH} ${h.industriesAccent}`,
    '',
    h.industriesText,
    '',
    ...ind.map((i) => `- **${i.title}:** ${i.text}`),
    '',
    `## ${h.workflowH} ${h.workflowAccent}`,
    '',
    h.workflowText,
    '',
    ...wf.map((w) => `${w.no}. **${w.title}:** ${w.text}`),
    '',
    `## ${h.partnersH} ${h.partnersAccent}`,
    '',
    h.partnersText,
    '',
    ...partners.flatMap((p, i) => [
      `### ${p.region}: ${p.name}`,
      '',
      `${en ? partnerScopeEn[i] : p.scope}.`,
      '',
      `- ${h.pContact}: ${p.contact}`,
      `- ${h.pEmail}: ${p.email}`,
      `- ${h.pPhone}: ${p.phone}`,
      ...p.address.map((a) => `- ${a}`),
      p.web ? `- Web: ${p.web}` : false,
      '',
    ]),
    `## ${h.faqH} ${h.faqAccent}`,
    '',
    ...fq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    ...contactBlock(lang),
  ]);
}

export function serviceMarkdown(page: SubPage, lang: Lang): string {
  const en = lang === 'en';
  const t = ui[lang];
  return join([
    `# ${page.title}`,
    '',
    `> ${page.claim}`,
    '',
    page.intro,
    '',
    page.form === 'reparatur' && [
      `## ${t.shipLabel}`,
      '',
      `${site.legalName}, ${site.office.street}, ${site.office.zip} ${site.office.city}, ${en ? 'Germany' : 'Deutschland'}`,
      '',
      `${t.shipNote}${t.shipNot}${t.shipNote2}`,
      '',
      `## ${t.repairH}`,
      '',
      en
        ? `${site.forms ? 'Online form' : `Request by email to ${mail('service')}, details see`}: ${u(serviceHref('en', 'reparatur-anfrage'))} – fields: company, contact person, address, email, phone, reference number, product (topex printer, topex dispenser, benchtop printer, controller, laser, thermal print head, other), type (e.g. 7054, 7108, 7162; controllers 7100, 7200, 7250), serial number, machine number, fault description.`
        : `${site.forms ? 'Online-Formular' : `Anfrage per E-Mail an ${mail('service')}, Angaben siehe`}: ${u(serviceHref('de', 'reparatur-anfrage'))} – Angaben: Firma, Ansprechpartner, Adresse, E-Mail, Telefon, Bezugsnummer, Produkt (topex Drucker, topex Spender, Tischdrucker, Steuerung, Laser, Thermoleiste, Anderes), Typ (z. B. 7054, 7108, 7162; Steuerungen 7100, 7200, 7250), Seriennummer, Anlagen- bzw. Maschinennummer, Fehlerbeschreibung.`,
      '',
      en
        ? 'Serial number: marked "SN" on the nameplate of the component. Machine number: marked "Maschinen-Nr." on the nameplate of the printer or dispenser.'
        : 'Seriennummer: steht als „SN" auf dem Typenschild des Bauteils. Anlagen-/Maschinennummer: steht als „Maschinen-Nr." auf dem Typenschild von Drucker oder Spender.',
      '',
      `${t.photosA}${site.emails.find((e) => e.key === 'service')!.address}.`,
      '',
    ].join('\n'),
    ...page.sections.flatMap((s) => [
      s.title ? `## ${s.title}` : false,
      '',
      s.text || false,
      '',
      ...(s.bullets ?? []).map((b) => `- ${b}`),
      '',
    ]),
    ...contactBlock(lang),
  ]);
}

export function impressumMarkdown(): string {
  return join([
    '# Impressum',
    '',
    '## Anbieter',
    '',
    `${site.legalName}`,
    `${site.address.street}`,
    `${site.address.zip} ${site.address.city}`,
    '',
    `Geschäftsführer: ${site.director}`,
    '',
    '## Büro · Lieferung · Abholung',
    '',
    `${site.office.street}, ${site.office.zip} ${site.office.city}`,
    '',
    '## Registereintrag',
    '',
    `- Registergericht: ${site.register.court}`,
    `- Registernummer: ${site.register.number}`,
    `- Steuernummer: ${site.taxNumber}`,
    `- D-U-N-S® Nummer: ${site.duns}`,
    '',
    '## Kontakt',
    '',
    `- Telefon: ${site.phoneDisplay}`,
    ...site.emails.map((e) => `- ${e.label}: ${e.address}`),
  ]);
}

/** Alle Seiten in einer Datei, mit Quellenangabe je Abschnitt */
export function fullText(): string {
  const parts: [string, string][] = [
    ['/', homeMarkdown('de')],
    ...servicePages.map((p): [string, string] => [`/service/${p.slug}/`, serviceMarkdown(p, 'de')]),
    ['/en/', homeMarkdown('en')],
    ...servicePagesEn.map((p): [string, string] => [`/en/service/${p.slug}/`, serviceMarkdown(p, 'en')]),
    ['/impressum/', impressumMarkdown()],
  ];
  return join([
    `# topex systems – ${site.legalName} (vollständiger Text / full text)`,
    '',
    `> Alle Inhalte von ${site.url} in einer Datei, Deutsch und Englisch. Kurzfassung: ${u('/llms.txt')}`,
    '',
    ...parts.flatMap(([p, md]) => ['---', '', `Quelle / Source: ${u(p)}`, '', md.replace(/^# /m, '# '), '']),
  ]);
}

export const markdownResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
