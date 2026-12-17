// Zentrale Firmendaten – hier ändern, wirkt auf der ganzen Website.
export const site = {
  name: 'topex systems',
  legalName: 'topex systems GmbH',
  url: 'https://topex-systems.com', // Live-Domain – muss mit astro.config.mjs (site) übereinstimmen
  phone: '+49 7026 93160',
  phoneDisplay: '+49 (0)70 26 / 93 16-0',
  email: 'info@topex-systems.com', // Hauptadresse
  // Firmenadresse = Rechnungs- und Postanschrift
  address: { street: 'Max-Eyth-Straße 6', zip: '71254', city: 'Ditzingen-Hirschlanden', country: 'DE' },
  // Büro sowie Liefer- und Abholadresse
  office: { street: 'Daimlerstraße 2', zip: '73268', city: 'Erkenbrechtsweiler', country: 'DE' },
  register: { court: 'Amtsgericht Stuttgart', number: 'HRB 808800' },
  duns: '317425485',
  director: 'Marc Brunner, Lucas Russo',
  shareholders: ['Buday GmbH', 'Marc Brunner', 'Lucas Russo', 'Sarah Schempp'],
  taxNumber: '70070 / 14730',
  // Tracking – leer lassen = kein Tracking und kein Cookie-Banner.
  // GTM hat Vorrang; GA4 und Google Ads dann im Tag Manager einrichten.
  // Formulare vorübergehend aus (Versand über Microsoft 365 noch nicht eingerichtet): true = Formulare, false = E-Mail-Links
  forms: false,
  gtmId: 'GTM-WT6P7DBB', // z. B. 'GTM-ABCD123'
  ga4Id: '', // nur nötig ohne GTM, z. B. 'G-ABCDEFGHIJ'
  // E-Mail-Adressen nach Zuständigkeit
  emails: [
    { key: 'info', label: 'Allgemein', address: 'info@topex-systems.com' },
    { key: 'service', label: 'Technische Anfragen / Service', address: 'service@topex-systems.com' },
    { key: 'order', label: 'Kaufmännische Anfragen / Bestellungen', address: 'order-service@topex-systems.com' },
    { key: 'invoice', label: 'Rechnungen', address: 'invoice@topex-systems.com' },
    { key: 'accounting', label: 'Mahnungen / Avise / Rückfragen zur Buchhaltung', address: 'accounting@topex-systems.com' },
    { key: 'purchasing', label: 'Einkauf', address: 'purchasing@topex-systems.com' },
  ],
};
export const mail = (key: string) => site.emails.find((e) => e.key === key)!.address;

// Muttergesellschaft – liefert Etiketten & Verbrauchsmaterial
export const partner = { name: 'Buday GmbH', url: 'https://www.buday.com/' };

// Leistungen auf der Startseite (Detailtexte der Unterseiten: src/data/pages.ts)
export const services = [
  {
    no: '01',
    id: 'support',
    href: '/service/support/',
    img: '/img/7000er-serie.jpg',
    title: 'Support',
    claim: 'Für Sie da – auch nach der Inbetriebnahme.',
    text: 'Schnelle Hilfe bei Störungen und Fragen rund um Betrieb, Wartung und Instandhaltung Ihrer Kennzeichnungssysteme.',
    items: ['Technische Hotline & Fernunterstützung', 'Wartung und Instandhaltung', 'Reparatur-Service', 'Schulungen'],
    cta: 'Mehr erfahren',
    external: false,
  },
  {
    no: '02',
    id: 'ersatzteile',
    href: '/service/ersatzteile/',
    img: '/img/mod-druck-etikettiersysteme.jpg',
    title: 'Ersatzteile',
    claim: 'Das passende Teil – weltweit geliefert.',
    text: 'Ersatz- und Verschleißteile für Drucker, Spender, Steuerungen und Lasersysteme – damit Ihre Anlage zuverlässig im Betrieb bleibt.',
    items: ['Ersatz- und Verschleißteile', 'Thermoleisten', 'Steuerungen & Komponenten', 'Versand weltweit'],
    cta: 'Mehr erfahren',
    external: false,
  },
  {
    no: '03',
    id: 'umbau',
    href: '/service/umbau-retrofit/',
    img: '/img/mod-es-sondermaschinen.jpg',
    title: 'Umbau von Bestandsanlagen',
    claim: 'Retrofit statt Neuanschaffung.',
    text: 'Wir bringen bestehende Anlagen auf den aktuellen Stand – vom Austausch abgekündigter Komponenten bis zur Anpassung an neue Anforderungen.',
    items: ['Modernisierung / Retrofit', 'Ersatz abgekündigter Komponenten', 'Anpassung an neue Produkte & Formate', 'Beratung zur Umrüstung'],
    cta: 'Mehr erfahren',
    external: false,
  },
  {
    no: '04',
    id: 'etiketten',
    href: partner.url,
    img: '/img/mod-standardetiketten.jpg',
    title: 'Etiketten & Transferfolien',
    claim: 'Jetzt bei unserer Muttergesellschaft Buday.',
    text: 'Etiketten und Verbrauchsmaterial liefert ab sofort unsere Muttergesellschaft, die Buday GmbH. Bestehende Artikel und Artikelstammdaten bleiben unverändert.',
    items: ['Standardetiketten', 'Sonderetiketten', 'Funktionsetiketten', 'Thermo-Transferfolien'],
    cta: 'Zu Buday',
    external: true,
  },
];

export const industries = [
  { title: 'Automotive', text: 'Bauteil- und Typenschildkennzeichnung direkt in der Linie.' },
  { title: 'E-Mobilität', text: 'Rückverfolgbare Kennzeichnung von Batterie- und Antriebskomponenten.' },
  { title: 'Industrieanwendungen', text: 'Systemlösungen für Fertigung und Montage.' },
  { title: 'Pharma & Diagnostik', text: 'Präzise, prozesssichere Kennzeichnung für sensible Produkte.' },
  { title: 'Logistik & Verpackung', text: 'Etikettieren im Takt – zuverlässig und lesbar.' },
  { title: 'Transport', text: 'Robuste Kennzeichnung für raue Einsatzbedingungen.' },
  { title: 'Defence', text: 'Dauerhafte, normgerechte Identifikation.' },
  { title: 'Erneuerbare Energien', text: 'Kennzeichnung für Komponenten mit langer Lebensdauer.' },
];

export const workflow = [
  { no: '01', title: 'Beratung', text: 'Wir analysieren Ihre Anlage und Ihre Anforderungen an die Kennzeichnung.' },
  { no: '02', title: 'Planung', text: 'Konzept, Konstruktion und Integration für Umbau und Modernisierung.' },
  { no: '03', title: 'Service', text: 'After-Sales-Service, Wartung und Ersatzteile.' },
];

// Internationale Vertriebs- und Servicepartner
export const partners = [
  {
    region: 'USA',
    scope: 'Vertrieb & Service: topex Etikettiersysteme, Ersatzteile und Verbrauchsmaterial',
    name: 'BTS International, LLC',
    sub: 'The Industrial Service & Spare Parts Solution',
    address: ['10815 John Price Road, Suite A', '28273 Charlotte, NC'],
    contact: 'Nicole Schwarz',
    email: 'topexusa@bts-international.com',
    phone: '+1 (0)704 971 6969',
    tel: '+17049716969',
    web: 'https://www.bts-international.com/',
    webLabel: 'www.bts-international.com',
  },
  {
    region: 'China – Changzhou',
    scope: 'Vertrieb & Service: topex Kennzeichnungs- & Etikettiersysteme',
    name: 'Changzhou Sinost Machinery Co., Ltd.',
    sub: '常州施诺特机械有限公司',
    address: ['No. 5 Gongye Road, Lujiaxiang, Niutang Town, Wujin District', 'Changzhou City, Jiangsu Province, P. R. China', '江苏省常州市武进区牛塘镇卢家巷工业路 5 号'],
    contact: 'Jason Wang / 王成',
    email: 'j.wang@sinost.biz',
    phone: '+86 (0) 150 6199 8520',
    tel: '+8615061998520',
    web: '',
    webLabel: '',
  },
];

// Häufige Fragen – erscheinen auf der Startseite, als strukturierte Daten (FAQPage) und in /llms.txt
export const faqs = [
  { q: 'Was bietet topex systems an?', a: 'Die topex systems GmbH ist Servicepartner für industrielle Kennzeichnung. Wir bieten Support, Ersatzteile und den Umbau (Retrofit) von Bestandsanlagen für topex Etikettier-, Laser- und RFID-Systeme.' },
  { q: 'Wer ist mein Ansprechpartner für Service und Ersatzteile für topex Anlagen?', a: 'Service, Reparaturen und Ersatzteile für topex Kennzeichnungssysteme erhalten Sie bei der topex systems GmbH. Technische Anfragen richten Sie an service@topex-systems.com, kaufmännische Anfragen und Bestellungen an order-service@topex-systems.com.' },
  { q: 'Wo bekomme ich Etiketten und Transferfolien?', a: 'Etiketten und Verbrauchsmaterial liefert unsere Muttergesellschaft, die Buday GmbH (www.buday.com). Bestehende Artikel und Artikelstammdaten bleiben unverändert. Buday bietet außerdem industrielle Klebelösungen, Klebebänder und Antirutschlösungen.' },
  { q: 'Wie stelle ich eine Reparatur-Anfrage?', a: 'Stellen Sie Ihre Anfrage unter Service › Reparatur-Anfrage und beschreiben Sie den Fehler. Nach der Prüfung erhalten Sie einen Kostenvoranschlag. Legen Sie dem Gerät nach Möglichkeit Original-Etiketten, ggf. Transferfolie und die Steuerung bei, damit wir die Funktion vollständig testen können.' },
  { q: 'An welche Adresse sende ich defekte Geräte?', a: 'Bitte senden Sie Geräte und Anlagen ausschließlich an: topex systems GmbH, Daimlerstraße 2, 73268 Erkenbrechtsweiler – nicht an die Firmenadresse in Ditzingen.' },
  { q: 'Wo finde ich die Seriennummer und die Anlagen- bzw. Maschinennummer?', a: 'Beide Nummern stehen auf dem Typenschild: die Seriennummer als „SN" auf dem Bauteil (z. B. Steuerung, Laser oder Thermoleiste), die Anlagennummer als „Maschinen-Nr." auf dem Typenschild von Drucker oder Spender.' },
  { q: 'Welche Angaben brauchen Sie für eine Ersatzteil-Anfrage?', a: 'Am schnellsten geht es mit den Angaben vom Typenschild: Gerätetyp, Seriennummer und – bei Teilen einer Anlage – die Anlagennummer. Wenn vorhanden, nennen Sie zusätzlich die Artikelnummer des Ersatzteils.' },
  { q: 'Mein Drucker oder meine Steuerung ist abgekündigt – was kann ich tun?', a: 'Eine Übersicht der abgekündigten Baureihen finden Sie unter Service › Produktabkündigungen. Wir prüfen, welche Ersatzteile noch lieferbar sind, und beraten Sie zu Alternativen und zum Umbau Ihrer Bestandsanlage.' },
  { q: 'Liefern Sie Ersatzteile auch ins Ausland?', a: 'Ja, Ersatzteilvertrieb und Service erfolgen weltweit. In den USA ist BTS International, LLC (Charlotte, NC) Ihr Ansprechpartner, in China die Changzhou Sinost Machinery Co., Ltd.' },
];
