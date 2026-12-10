// Zweisprachigkeit (DE/EN): Sprache erkennen, Pfade bilden, feste Oberflächentexte.
// Inhalte der englischen Seiten: src/data/en.ts
export type Lang = 'de' | 'en';

export const langFromUrl = (url: URL): Lang => (url.pathname.startsWith('/en/') || url.pathname === '/en' ? 'en' : 'de');

/** Pfad in der jeweiligen Sprache: path('en', '/#kontakt') → '/en/#kontakt' */
export const path = (lang: Lang, p: string) => (lang === 'en' ? '/en' + p : p);

// Service-Unterseiten: deutsche ↔ englische Adresse
export const serviceSlugs: Record<string, string> = {
  support: 'support',
  ersatzteile: 'spare-parts',
  'umbau-retrofit': 'retrofit',
  produktabkuendigungen: 'discontinued-products',
  'reparatur-anfrage': 'repair-request',
};
export const serviceHref = (lang: Lang, deSlug: string) =>
  lang === 'en' ? `/en/service/${serviceSlugs[deSlug]}/` : `/service/${deSlug}/`;

export const ui = {
  de: {
    htmlLang: 'de', ogLocale: 'de_DE', inLanguage: 'de-DE',
    skip: 'Zum Inhalt springen', home: 'Startseite', mainNav: 'Hauptnavigation', menuOpen: 'Menü öffnen',
    ctaShort: 'Anfrage', ctaRest: ' stellen', cta: 'Anfrage stellen',
    switchLabel: 'English version', switchShort: 'EN',
    footerClaim: 'Servicepartner für industrielle Kennzeichnung: Support, Ersatzteile und Umbau von Bestandsanlagen.',
    footerService: 'Service', footerContact: 'Kontakt', footerLegal: 'Rechtliches',
    labelsLink: 'Etiketten & Transferfolien (Buday) ↗',
    officeLine: 'Büro, Lieferung & Abholung:',
    imprint: 'Impressum', privacy: 'Datenschutz',
    orgDescription: 'Servicepartner für industrielle Kennzeichnung: Support, Ersatzteile und Umbau von Bestandsanlagen für Etikettier-, Laser- und RFID-Systeme.',
    // Kontaktbereich
    contactLabel: 'Kontakt', contactH1: 'Sprechen wir über', contactH2: 'Ihre Anwendung.',
    contactIntro: 'Beschreiben Sie kurz Ihre Anlage und Ihr Anliegen – wir melden uns mit einem konkreten Vorschlag.',
    repairTeaser: 'Gerät defekt? Für Einsendungen nutzen Sie bitte direkt das Reparatur-Formular.', repairBtn: 'Zur Reparatur-Anfrage',
    phone: 'Telefon', email: 'E-Mail', serviceTech: 'Service & Technik', orders: 'Bestellungen',
    companyAddress: 'Firmenadresse', officeAddress: 'Büro · Lieferung · Abholung',
    fName: 'Name *', fCompany: 'Firma', fEmail: 'E-Mail *', fPhone: 'Telefon', fInterest: 'Anliegen', fChoose: 'Bitte wählen',
    fMessage: 'Nachricht', fMessagePh: 'Anlage / Typ, Serien- oder Anlagennummer, Ihr Anliegen …',
    consentA: 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der ', consentLink: 'Datenschutzerklärung', consentB: '. *',
    send: 'Anfrage stellen',
    sRequired: 'Bitte füllen Sie alle Pflichtfelder (*) aus.', sSending: 'Wird gesendet …', sOk: 'Vielen Dank! Wir melden uns in Kürze bei Ihnen.',
    sFail: 'Das hat leider nicht geklappt. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail.', sOffline: 'Keine Verbindung. Bitte versuchen Sie es erneut.',
    // Anliegen: value = deutscher Wert (steuert die Weiterleitung in lead.php)
    interests: [
      { value: 'Support', label: 'Support' },
      { value: 'Ersatzteile', label: 'Ersatzteile' },
      { value: 'Umbau von Bestandsanlagen', label: 'Umbau von Bestandsanlagen' },
    ],
    // Unterseiten
    crumbHome: 'Start', crumbs: 'Brotkrumen', modulesLabel: 'Systeme & Module', modulesH: 'Das komplette Programm.', modulesCta: 'Anfragen',
    shipLabel: 'Einsendeadresse', shipNote: 'Bitte senden Sie Geräte und Anlagen ausschließlich an diese Adresse – ', shipNot: 'nicht', shipNote2: ' an die Firmenadresse in Ditzingen.',
    repairH: 'Reparatur anfragen', photosA: 'Fotos von sichtbaren Schäden senden Sie uns bitte per E-Mail an ',
    asideLabel: 'Beratung', asideQ: 'Fragen zu', asideText: 'Sprechen Sie mit uns – wir finden die passende Lösung für Ihre Anwendung.',
    certsLabel: 'Nachweise', certsH: 'Zertifikate zum Download', galleryLabel: 'Im Überblick', galleryH: 'Anwendungen',
  },
  en: {
    htmlLang: 'en', ogLocale: 'en_US', inLanguage: 'en',
    skip: 'Skip to content', home: 'Home page', mainNav: 'Main navigation', menuOpen: 'Open menu',
    ctaShort: 'Send', ctaRest: ' inquiry', cta: 'Send inquiry',
    switchLabel: 'Deutsche Version', switchShort: 'DE',
    footerClaim: 'Service partner for industrial marking: support, spare parts and retrofit of existing systems.',
    footerService: 'Service', footerContact: 'Contact', footerLegal: 'Legal',
    labelsLink: 'Labels & transfer ribbons (Buday) ↗',
    officeLine: 'Office, delivery & pickup:',
    imprint: 'Legal notice (German)', privacy: 'Privacy policy (German)',
    orgDescription: 'Service partner for industrial marking: support, spare parts and retrofit of existing labeling, laser and RFID systems.',
    contactLabel: 'Contact', contactH1: "Let's talk about", contactH2: 'your system.',
    contactIntro: 'Briefly describe your system and your request – we will get back to you with a concrete proposal.',
    repairTeaser: 'Device defective? To send in equipment, please use the repair request form.', repairBtn: 'Go to repair request',
    phone: 'Phone', email: 'Email', serviceTech: 'Service & technical', orders: 'Orders',
    companyAddress: 'Company address', officeAddress: 'Office · Delivery · Pickup',
    fName: 'Name *', fCompany: 'Company', fEmail: 'Email *', fPhone: 'Phone', fInterest: 'Topic', fChoose: 'Please select',
    fMessage: 'Message', fMessagePh: 'System / type, serial or machine number, your request …',
    consentA: 'I agree that my details will be used to process my inquiry. More in the ', consentLink: 'privacy policy (German)', consentB: '. *',
    send: 'Send inquiry',
    sRequired: 'Please fill in all required fields (*).', sSending: 'Sending …', sOk: 'Thank you! We will get back to you shortly.',
    sFail: 'Unfortunately, that did not work. Please call us or send us an email.', sOffline: 'No connection. Please try again.',
    interests: [
      { value: 'Support', label: 'Support' },
      { value: 'Ersatzteile', label: 'Spare parts' },
      { value: 'Umbau von Bestandsanlagen', label: 'Retrofit of existing systems' },
    ],
    crumbHome: 'Home', crumbs: 'Breadcrumb', modulesLabel: 'Systems & modules', modulesH: 'The complete range.', modulesCta: 'Inquire',
    shipLabel: 'Shipping address for repairs', shipNote: 'Please send devices and systems to this address only – ', shipNot: 'not', shipNote2: ' to the company address in Ditzingen.',
    repairH: 'Request a repair', photosA: 'Please email photos of any visible damage to ',
    asideLabel: 'Advice', asideQ: 'Questions about', asideText: 'Talk to us – we will find the right solution for your system.',
    certsLabel: 'Certificates', certsH: 'Certificates for download', galleryLabel: 'Overview', galleryH: 'Applications',
  },
} as const;
