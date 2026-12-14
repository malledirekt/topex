// /llms.txt – kompakte Zusammenfassung der Website für KI-Assistenten und LLM-Suchen.
// Wird beim Build aus src/data erzeugt und bleibt so automatisch aktuell.
import type { APIRoute } from 'astro';
import { site, partner, partners, faqs } from '../data/site';
import { servicePages } from '../data/pages';
import { servicePagesEn } from '../data/en';

export const GET: APIRoute = () => {
  const u = (path: string) => site.url + path;
  const lines = [
    `# topex systems (${site.legalName})`,
    '',
    '> Servicepartner für industrielle Kennzeichnung: Support, Ersatzteile und Umbau (Retrofit) von Bestandsanlagen für topex Etikettier-, Laser- und RFID-Systeme. Ersatzteilvertrieb und Service weltweit. Etiketten und Transferfolien liefert die Muttergesellschaft Buday GmbH.',
    '',
    '## Leistungen',
    ...servicePages.map((p) => `- [${p.title}](${u(`/service/${p.slug}.md`)}): ${p.intro}`),
    `- [Etiketten & Transferfolien](${partner.url}): Lieferung über die Muttergesellschaft ${partner.name}.`,
    '',
    '## Unternehmen',
    `- Firma: ${site.legalName}, Geschäftsführer ${site.director}`,
    `- Firmenadresse (Bestellungen, Rechnungen, Post): ${site.address.street}, ${site.address.zip} ${site.address.city}, Deutschland`,
    `- Büro, Lieferung, Abholung und Einsendung von Reparaturen: ${site.office.street}, ${site.office.zip} ${site.office.city}, Deutschland`,
    `- Handelsregister: ${site.register.court}, ${site.register.number}`,
    `- Telefon: ${site.phoneDisplay}`,
    '',
    '## Kontakt',
    ...site.emails.map((e) => `- ${e.label}: ${e.address}`),
    `- [Kontaktformular](${u('/#kontakt')})`,
    `- [Reparatur-Anfrage](${u('/service/reparatur-anfrage/')})`,
    '',
    '## Partner international',
    ...partners.map((p) => `- ${p.region}: ${p.name}, ${p.address.slice(0, 2).join(', ')} – ${p.scope}. Kontakt: ${p.contact}, ${p.email}, ${p.phone}${p.web ? `, ${p.web}` : ''}`),
    '',
    '## Häufige Fragen',
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
    '## English',
    `English version of this website: ${u('/en/')}`,
    '',
    'topex systems GmbH is a service partner for industrial marking: support, spare parts and retrofit of existing topex labeling, laser and RFID systems, with spare parts sales and service worldwide. Labels and transfer ribbons are supplied by the parent company Buday GmbH.',
    '',
    ...servicePagesEn.map((p) => `- [${p.title}](${u(`/en/service/${p.slug}.md`)}): ${p.intro}`),
    '',
    '## Weitere Fassungen',
    `- [Vollständiger Text aller Seiten (DE + EN)](${u('/llms-full.txt')})`,
    `- [Startseite als Markdown](${u('/index.md')}) · [English home page as Markdown](${u('/en/index.md')})`,
    '- Jede Seite gibt es auch als Markdown: Adresse ohne abschließenden Schrägstrich, mit „.md“ am Ende (z. B. /service/ersatzteile.md).',
    '',
    '## Rechtliches',
    `- [Impressum](${u('/impressum/')})`,
    `- [Datenschutz](${u('/datenschutz/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
