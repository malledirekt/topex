// Zentrale Firmendaten – hier ändern, wirkt auf der ganzen Website.
export const site = {
  name: 'topex-systems',
  legalName: 'Topex Systems GmbH',
  url: 'https://topex-systems.com',
  phone: '+49 7026 93160',
  phoneDisplay: '+49 (0)70 26 / 93 16-0',
  email: 'info@topex-systems.com', // Hauptadresse
  // Firmenadresse = Rechnungs- und Postanschrift
  address: { street: 'Max-Eyth-Straße 6', zip: '71254', city: 'Ditzingen-Hirschlanden', country: 'DE' },
  // Büro sowie Liefer- und Abholadresse
  office: { street: 'Daimlerstraße 2', zip: '73268', city: 'Erkenbrechtsweiler', country: 'DE' },
  register: { court: 'Amtsgericht Stuttgart', number: 'HRB 808800' },
  duns: '317425485',
  director: 'Sven Meinl',
  shareholders: ['Marc Brunner', 'Lucas Russo'],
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
