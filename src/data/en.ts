// Englische Inhalte – Gegenstück zu src/data/site.ts und src/data/pages.ts.
// Bei Textänderungen auf Deutsch bitte hier die englische Fassung mitpflegen.
import type { SubPage } from './pages';
import { partner } from './site';

export const servicesEn = [
  {
    no: '01', id: 'support', href: '/en/service/support/', img: '/img/7000er-serie.jpg',
    title: 'Support',
    claim: 'There for you – long after commissioning.',
    text: 'Fast help with malfunctions and questions about the operation, servicing and maintenance of your marking systems.',
    items: ['Technical hotline & remote support', 'Servicing and maintenance', 'Repair service', 'Training'],
    cta: 'Learn more', external: false,
  },
  {
    no: '02', id: 'spare-parts', href: '/en/service/spare-parts/', img: '/img/mod-druck-etikettiersysteme.jpg',
    title: 'Spare parts',
    claim: 'The right part – shipped worldwide.',
    text: 'Spare and wear parts for printers, dispensers, controllers and laser systems – so your system stays reliably in operation.',
    items: ['Spare and wear parts', 'Thermal print heads', 'Controllers & components', 'Worldwide shipping'],
    cta: 'Learn more', external: false,
  },
  {
    no: '03', id: 'retrofit', href: '/en/service/retrofit/', img: '/img/mod-es-sondermaschinen.jpg',
    title: 'Retrofit of existing systems',
    claim: 'Retrofit instead of replacement.',
    text: 'We bring existing systems up to date – from replacing discontinued components to adapting them to new requirements.',
    items: ['Modernization / retrofit', 'Replacement of discontinued components', 'Adaptation to new products & formats', 'Conversion consulting'],
    cta: 'Learn more', external: false,
  },
  {
    no: '04', id: 'labels', href: partner.url, img: '/img/mod-standardetiketten.jpg',
    title: 'Labels & transfer ribbons',
    claim: 'Now supplied by our parent company Buday.',
    text: 'Labels and consumables are now supplied by our parent company, Buday GmbH. Existing items and item master data remain unchanged.',
    items: ['Standard labels', 'Special labels', 'Functional labels', 'Thermal transfer ribbons'],
    cta: 'Go to Buday', external: true,
  },
];

export const industriesEn = [
  { title: 'Automotive', text: 'Component and nameplate marking directly on the line.' },
  { title: 'E-mobility', text: 'Traceable marking of battery and drive components.' },
  { title: 'Industrial applications', text: 'System solutions for manufacturing and assembly.' },
  { title: 'Pharma & diagnostics', text: 'Precise, process-reliable marking for sensitive products.' },
  { title: 'Logistics & packaging', text: 'Labeling at line speed – reliable and legible.' },
  { title: 'Transport', text: 'Robust marking for harsh operating conditions.' },
  { title: 'Defence', text: 'Durable, standards-compliant identification.' },
  { title: 'Renewable energy', text: 'Marking for components with a long service life.' },
];

export const workflowEn = [
  { no: '01', title: 'Consulting', text: 'We analyze your system and your marking requirements.' },
  { no: '02', title: 'Planning', text: 'Concept, design and integration for retrofit and modernization.' },
  { no: '03', title: 'Service', text: 'After-sales service, maintenance and spare parts.' },
];

// Leistungsbeschreibung der Partner (Reihenfolge wie in site.ts)
export const partnerScopeEn = [
  'Sales & service: topex labeling systems, spare parts and consumables',
  'Sales & service: topex marking & labeling systems',
];

export const faqsEn = [
  { q: 'What does topex systems offer?', a: 'topex systems GmbH is a service partner for industrial marking. We offer support, spare parts and the retrofit of existing topex labeling, laser and RFID systems.' },
  { q: 'Who is my contact for service and spare parts for topex systems?', a: 'Service, repairs and spare parts for topex marking systems are provided by topex systems GmbH. Please send technical inquiries to service@topex-systems.com and commercial inquiries and orders to order-service@topex-systems.com.' },
  { q: 'Where can I get labels and transfer ribbons?', a: 'Labels and consumables are supplied by our parent company, Buday GmbH (www.buday.com). Existing items and item master data remain unchanged. Buday also offers industrial adhesive solutions, adhesive tapes and anti-slip solutions.' },
  { q: 'How do I submit a repair request?', a: 'Submit your request under Service › Repair request and describe the fault. After inspection, you will receive a cost estimate. If possible, include original labels, transfer ribbon if applicable, and the controller with the device so that we can fully test its function.' },
  { q: 'Where do I send defective devices?', a: 'Please send devices and systems only to: topex systems GmbH, Daimlerstraße 2, 73268 Erkenbrechtsweiler, Germany – not to the company address in Ditzingen.' },
  { q: 'Where can I find the serial number and the machine number?', a: 'Both numbers are on the nameplate: the serial number is marked "SN" on the component (e.g. controller, laser or thermal print head), the machine number is marked "Maschinen-Nr." on the nameplate of the printer or dispenser.' },
  { q: 'What information do you need for a spare parts inquiry?', a: 'The quickest way is with the details from the nameplate: device type, serial number and – for parts of a larger system – the machine number. If available, please also include the item number of the spare part.' },
  { q: 'My printer or controller has been discontinued – what can I do?', a: 'You will find an overview of discontinued product lines under Service › Discontinued products. We check which spare parts are still available and advise you on alternatives and on retrofitting your existing system.' },
  { q: 'Do you ship spare parts internationally?', a: 'Yes, spare parts sales and service are available worldwide. In the USA, your contact is BTS International, LLC (Charlotte, NC); in China, Changzhou Sinost Machinery Co., Ltd.' },
];

export const servicePagesEn: (SubPage & { deSlug: string })[] = [
  {
    deSlug: 'support', slug: 'support', description: 'Support for topex labeling, laser and RFID systems: technical hotline, remote support, maintenance, repairs and training – directly from topex systems.', nav: 'Support', title: 'Support',
    claim: 'Service you can rely on.',
    intro: 'Our service team supports you with malfunctions and all questions about the operation, maintenance and optimization of your marking systems – fast, competent and with in-depth system know-how.',
    sections: [
      { title: 'What we offer', bullets: ['Technical hotline and remote support', 'Fast response to malfunctions and downtime', 'Servicing and maintenance', 'Repair of devices sent in'] },
      { title: 'Training', text: 'Maintenance, software and operator training prepares your staff to handle the system safely – on request directly at your site.' },
      { title: 'Device defective?', text: 'Use our repair request under Service › Repair request. You will also find the instructions for sending in devices there.' },
    ],
  },
  {
    deSlug: 'ersatzteile', slug: 'spare-parts', description: 'Spare and wear parts for topex printers, label dispensers, controllers and laser systems – including older product lines. Shipped worldwide.', nav: 'Spare parts', title: 'Spare parts',
    claim: 'The right part – shipped worldwide.',
    intro: 'We supply your existing systems with spare and wear parts: for printers, label dispensers, controllers and laser systems. This keeps your marking available for the long term.',
    sections: [
      { title: 'What we offer', bullets: ['Spare and wear parts for printers and dispensers', 'Thermal print heads', 'Controllers and components', 'Spare parts sales worldwide'] },
      { title: 'How to inquire', text: 'The quickest way is with the details from the nameplate: device type, serial number and – for parts of a larger system – the machine number. If available, please also include the item number of the spare part.' },
      { title: 'Discontinued product lines', text: 'If a part is no longer available, we advise you on alternatives and on retrofitting your system. You will find an overview under Service › Discontinued products.' },
    ],
  },
  {
    deSlug: 'umbau-retrofit', slug: 'retrofit', description: 'Retrofit instead of replacement: topex systems modernizes your labeling and marking system and replaces discontinued printers and controllers.', nav: 'Retrofit', title: 'Retrofit of existing systems',
    claim: 'Retrofit instead of replacement.',
    intro: 'Your system is running, but components have been discontinued or your requirements have changed? We retrofit existing systems and bring them up to date – cost-effectively and with as little downtime as possible.',
    sections: [
      { title: 'Typical retrofits', bullets: ['Replacement of discontinued printers and controllers', 'Modernization of controls and components', 'Adaptation to new products and label formats', 'Extension of existing systems'] },
      { title: 'How we proceed', bullets: ['Assessment of your system', 'Retrofit concept and quotation', 'Retrofit and recommissioning', 'Service and spare parts for the retrofitted system'] },
    ],
  },
  {
    deSlug: 'produktabkuendigungen', slug: 'discontinued-products', description: 'Discontinued topex printers, controllers and components at a glance – with advice on spare parts, alternatives and retrofitting your system.', nav: 'Discontinued products', title: 'Discontinued products',
    claim: 'Discontinued product lines at a glance.',
    intro: 'The following product lines have been discontinued and are no longer available or only available for a limited time. Please check the nameplate to see whether your products are affected.',
    sections: [
      { title: 'Printers', bullets: [
        'Printer series 1000: 1000/8, 1100/8, 1200/8, 1300/8, 1000/12, 1100/12, 1200/12, 1300/12',
        'Printer series 2000: 2000/8, 2100/8, 2200/8, 2500/8',
        'Printer series 3000: 3054, 3108, 3162',
        'Label sensor GS06 (for printer series 1000 and 7000 and dispensers)',
      ] },
      { title: 'Controllers', bullets: [
        '2200/8, 2200/12 HYC, 2400 HYC, 2500',
        '3000, 7000, 7100',
        'Dispenser controller 50 ECO',
        'Dispenser controller MC 100',
      ] },
      { title: 'Benchtop printers, lasers and accessories', bullets: [
        'Intermec: series 501, 601, PM4i, PF4i',
        'Zebra: Xi series up to series 4, Z4M, Z6M, 26M, 105, ZM400, ZM600, ZT410, ZT420',
        'Laser: Trumpf TruMark 3020',
        'Roll handling: laser LM5100',
        'Stepper motor (item no. K0003772)',
        '2D scan head, aperture 8.5 mm, without lens (SK8.5; item no. 4693 and 10006394)',
        'Vacuum switch assembly, old version (item no. K0003063)',
        'Universal Robots controllers CB1 to CB3 (spare parts for the CB3 series until 2032)',
      ] },
      { title: 'Is your system affected?', text: 'Talk to us: we check which spare parts are still available and personally advise you on alternatives and on retrofitting your existing system.' },
    ],
  },
  {
    deSlug: 'reparatur-anfrage', slug: 'repair-request', description: 'Repair request for topex printers, dispensers, controllers, lasers and thermal print heads: request online, send in, receive a cost estimate.', nav: 'Repair request', title: 'Repair request',
    claim: 'Send in for service or repair.',
    intro: 'Is your device defective or due for maintenance? Send us your request – we will get back to you with the next steps. Please note the instructions for sending in devices.',
    form: 'reparatur',
    sections: [
      { title: 'Instructions for sending in devices', bullets: [
        'Consumables: Please include sufficient original labels and, if applicable, transfer ribbon as well as the controller so that we can set the parameters and fully test the function.',
        'Lasers: For water-cooled CO₂ lasers, carefully dry and clean the cooling tube with compressed air – this prevents consequential damage and higher repair costs.',
        'Packaging: Ship the device in its original packaging or with its mounting frame to avoid transport damage.',
        'Costs: Inspection is charged based on time and effort. After inspection, you will receive a cost estimate; if you commission the repair, the inspection fee will be credited.',
      ] },
    ],
  },
];
