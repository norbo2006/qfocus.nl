// Alle teksten en vaste gegevens van de site op één plek.
// Verzin hier niets: geen klanten, cijfers, certificeringen of contactgegevens.

export const contact = {
  email: 'info@qfocus.nl',
  linkedin: 'https://www.linkedin.com/company/qfocusbv/',
  kvk: '95853618',
} as const;

export type Route = '/' | '/expertise' | '/expertise/afas' | '/expertise/praktijkcases' | '/aanpak' | '/over-ons' | '/contact' | '/privacy';

export const navigatie: { label: string; href: string; route?: Route }[] = [
  { label: 'Aanpak', href: '/aanpak', route: '/aanpak' },
  { label: 'Expertise', href: '/expertise', route: '/expertise' },
  // Ontwerp v2: praktijkcases in het menu (blijft een pagina onder Expertise).
  { label: 'Praktijk', href: '/expertise/praktijkcases', route: '/expertise/praktijkcases' },
  { label: 'Over ons', href: '/over-ons', route: '/over-ons' },
];

// Drie thema's (Norbert 29-12: acht vakgebieden was te veel). De oude vakgebieden staan per thema als
// "vakgebieden" en in de punten, zodat er geen inhoud of zoekterm verloren gaat.
export type Thema = {
  id: string;
  titel: string;
  tekst: string;
  lang: string;
  vakgebieden: string[];
  punten: string[];
  beeld: string;
  icoon: string;
};

export const themas: Thema[] = [
  {
    id: 'testmanagement-coordinatie',
    titel: 'Testmanagement en testcoördinatie',
    tekst: 'Wij beginnen bij de risico’s, zetten het testen op en houden overzicht tot en met de livegang.',
    lang: 'Wij beginnen bij de risico’s, zetten het testen op en houden overzicht tot en met de livegang. Wij brengen projectteam, key-users, leveranciers en beheer bij elkaar en maken zichtbaar wat is getest, welke bevindingen openstaan en welke risico’s overblijven.',
    vakgebieden: ['Testmanagement', 'Testcoördinatie', 'Bevindingenbeheer', 'Kwaliteitsrapportages'],
    punten: [
      'Productrisicoanalyse en teststrategie, samen met de stakeholders',
      'Testplan, planning en kwaliteitscriteria afstemmen',
      'Werkgroepen voor test en acceptatie leiden en de voortgang bewaken',
      'Bevindingenbeheer: registratie, prioriteit, eigenaarschap, herstel en hertesten',
      'Rapportages over testdekking, voortgang en resterende risico’s',
      'Een onderbouwd besluit over de livegang',
    ],
    beeld: 'thema-regie',
    icoon: 'kompas',
  },
  {
    id: 'software-ketens-testen',
    titel: 'Software en ketens testen',
    tekst: 'Acceptatie-, keten- en regressietesten, samen met gebruikers, zodat de software aansluit op de praktijk.',
    lang: 'Wij testen vanuit de gebruiker en over systeemgrenzen heen, vaak bij AFAS-implementaties en nieuwe releases. Wij betrekken gebruikers vroeg, testen samen met hen de belangrijkste processen en automatiseren waar dat waarde toevoegt, van API tot app.',
    vakgebieden: ['Acceptatie- en ketentesten', 'Testautomatisering'],
    punten: [
      'Functionele testen en gebruikersacceptatietesten, samen met key-users',
      'Koppelingen en gegevensstromen tussen systemen controleren',
      'Ketentesten over systeemgrenzen heen, ook bij meerdere leveranciers',
      'Testautomatisering voor web, API en mobiele apps',
      'Behaviour Driven Development en een regressieset die meedraait in de pijplijn',
    ],
    beeld: 'thema-testen',
    icoon: 'scherm',
  },
  {
    id: 'testen-verbeteren-borgen',
    titel: 'Testen verbeteren en borgen',
    tekst: 'Testprocesverbetering, regressietesten in beheer en trainingen op basis van TMap, zodat ook elke volgende release beheerst live gaat.',
    lang: 'Wij versterken teams, helpen beheer met regressietesten bij nieuwe releases en geven trainingen op basis van TMap. Met handleidingen en instructiekaarten kunnen gebruikers goed aan de slag. Zo gaat ook elke volgende release beheerst live.',
    vakgebieden: ['Testprocesverbetering', 'Training & coaching'],
    punten: [
      'Regressietesten in de releasekalender van de beheerorganisatie',
      'User stories en acceptatiecriteria scherp voordat er gebouwd wordt',
      'Testen inpassen in Scrum, DevOps en CI/CD',
      'Trainingen op basis van TMap en maatwerktrainingen, direct toepasbaar',
      'Handleidingen en instructiekaarten voor gebruikers en beheer',
      'Coaching van testers, teams en functioneel beheerders',
    ],
    beeld: 'thema-inzicht',
    icoon: 'persoon',
  },
];

// Homepage: herkenbare situaties, vanuit de vraag van de bezoeker (tekst coordinator 29-12).
export const herkenning: { tekst: string; link?: { href: string; label: string } }[] = [
  { tekst: 'Je voert AFAS of een ander systeem in en wilt zeker weten dat alles werkt voordat je live gaat.' },
  { tekst: 'Meerdere leveranciers leveren een deel, maar niemand bewaakt het geheel.' },
  {
    tekst: 'Elke nieuwe release kost beheer veel tijd, en toch gaat er soms iets mis.',
    link: { href: '/expertise/afas#releases', label: 'Zo testen wij AFAS-releases' },
  },
];

// Aanpak: op welk moment je instapt, elk met de stap waar wij beginnen. Anders dan "Herken je dit?" op de home:
// dit gaat over het moment in het traject, niet over het probleem.
export const instappen = [
  { moment: 'Aan het begin', tekst: 'Je staat voor een invoering of migratie. Wij beginnen bij de risico’s en maken de testaanpak.', stap: 1 },
  { moment: 'Als het testen vastloopt', tekst: 'Er wordt al getest, maar het overzicht ontbreekt. Wij brengen structuur en coördineren de testen.', stap: 3 },
  { moment: 'Vlak voor de livegang', tekst: 'Je wilt weten of je live kunt. Wij laten zien wat er is getest en geven een advies voor het go/no-go-besluit.', stap: 4 },
  { moment: 'Na de livegang', tekst: 'Nieuwe releases blijven komen. Wij zetten regressietesten op die beheer zelf kan vasthouden.', stap: 5 },
] as const;

// Vijf stappen (29-12). Alleen werkwijzen uit het CV van december 2026.
export const aanpak = [
  {
    titel: 'Risico’s bepalen',
    kort: 'Samen bepalen waar fouten de meeste impact hebben.',
    wij: 'Wij voeren een productrisicoanalyse uit met de stakeholders: wat moet de software doen en waar raakt een fout de organisatie het hardst?',
    jij: 'Jij en de key-users vertellen welke processen ertoe doen.',
    oplevert: 'Een helder beeld van de risico’s en waar de testinspanning komt.',
  },
  {
    titel: 'Testaanpak maken',
    kort: 'Een teststrategie en testplan die bij de risico’s passen.',
    wij: 'Wij maken de teststrategie en het testplan, met scope, planning en kwaliteitscriteria.',
    jij: 'Jij stemt scope en planning af en wijst key-users aan.',
    oplevert: 'Een gedragen testaanpak waarin iedereen weet wat er getest wordt, waarom en wanneer.',
  },
  {
    titel: 'Samen testen',
    kort: 'Testen met key-users, leveranciers en beheer.',
    wij: 'Wij begeleiden de key-users, stellen testscripts op, coördineren de functionele, keten- en acceptatietesten en testen zelf mee. Bevindingen registreren en volgen wij op tot en met het hertesten.',
    jij: 'Key-users testen mee; leveranciers herstellen de bevindingen.',
    oplevert: 'Zichtbare voortgang en bevindingen die worden opgelost.',
  },
  {
    titel: 'Klaar voor livegang',
    kort: 'Een onderbouwd besluit over de livegang.',
    wij: 'Wij rapporteren wat is getest, welke bevindingen openstaan en welke risico’s overblijven, en geven een advies voor het go/no-go-besluit.',
    jij: 'Jij neemt het go/no-go-besluit, op basis van feiten.',
    oplevert: 'Je weet vóór de livegang waar je staat. Zo ga je gecontroleerd live.',
  },
  {
    titel: 'Goed blijven in beheer',
    kort: 'Regressietesten bij elke nieuwe release, ook van AFAS.',
    wij: 'Releases van AFAS en andere pakketten zijn vooraf bekend. Daarom plannen wij de regressietesten in de releasekalender, in plaats van telkens ad hoc, en testen wij of alles goed blijft werken. Ook dragen wij een testaanpak, handleidingen en trainingen over.',
    jij: 'Beheer houdt het testen vast, met onze ondersteuning waar nodig.',
    oplevert: 'Ook na de livegang vertrouwen dat het systeem en de koppelingen blijven werken.',
  },
] as const;

export const praktijk = {
  trajecten: [
    {
      titel: 'AFAS Profit en andere ERP-pakketten',
      tekst: 'Veel van ons werk draait om AFAS: wij testen de implementatie en nieuwe releases, en maken handleidingen en instructiekaarten.',
    },
    {
      titel: 'Ketens met meerdere systemen en leveranciers',
      tekst: 'Overzicht houden waar processen over systeemgrenzen heen lopen.',
    },
    {
      titel: 'Van embedded systemen tot web en mobiel',
      tekst: 'Technische diepgang waar nodig, gericht op wat de gebruiker merkt.',
    },
  ],
  sectoren: 'Overheid, onderwijs, zorg en welzijn, accountancy, defensie, openbaar vervoer, transport en logistiek, facilitaire dienstverlening en horeca.',
} as const;

// Praktijkvoorbeelden: alleen feiten uit het CV van december 2026. Norbert gaf 28-12 akkoord voor naam en logo.
// Geen aanbevelingen of citaten van klanten; geen aantallen klanten van Flynth.
// toonLogo: zet op false als een klant geen akkoord geeft voor het logo; de naam blijft dan als tekst staan.
export const praktijkvoorbeelden = [
  {
    klant: 'Asito',
    id: 'asito',
    toonLogo: true,
    rol: 'Testmanager',
    periode: 'Oktober 2023 – heden',
    vraag: 'Asito startte in 2023 het programma Proces & IT, voor betere processen en een nieuw IT-landschap. SAP werd vervangen door onder andere AFAS Profit, ORTEC, UBEEO, APPREO en Dynamics CRM. De vraag: zorg dat dit landschap als geheel werkt voordat het live gaat.',
    aanpakPunten: [
      'Een overkoepelende testaanpak en testplannen opgesteld',
      'Functionele, keten- en gebruikersacceptatietesten gecoördineerd',
      'De samenwerking tussen projectteams en key-users gefaciliteerd',
      'Sinds de livegang: regressie- en ketentesten binnen de releasekalender',
    ],
    lastig: 'Een complex landschap met vijf systemen van verschillende leveranciers, waarin processen over systeemgrenzen heen lopen.',
    resultaat: 'Het nieuwe IT-landschap ging in januari 2025 gecontroleerd live. De testaanpak zorgde voor duidelijke verantwoordelijkheden en tijdig inzicht in risico’s. Sindsdien testen wij bij elke AFAS-release of AFAS en de koppelingen goed blijven werken.',
    cijfers: [
      { waarde: '5', label: 'systemen in één keten getest' },
      { waarde: 'jan 2025', label: 'gecontroleerd live' },
      { waarde: 'elke', label: 'AFAS-release sindsdien getest' },
    ],
    getest: ['Functionele testen', 'Ketentesten tussen AFAS en de andere systemen', 'Gebruikersacceptatietesten', 'Regressietesten bij elke AFAS-release'],
    logo: '/img/klanten/asito.svg',
    sector: 'Schoonmaak en facilitaire dienstverlening',
    titel: 'Een nieuw IT-landschap, gecontroleerd live',
    kort: 'Asito verving SAP door een nieuw IT-landschap met onder andere AFAS Profit. Wij zetten het testtraject op en coördineerden de testen. Het landschap ging in januari 2025 gecontroleerd live, en sindsdien testen wij elke AFAS-release.',
    tekst:
      'Asito verving SAP door een nieuw IT-landschap met onder andere AFAS Profit, ORTEC en Dynamics CRM. Wij zetten het testtraject op en coördineerden de functionele, keten- en acceptatietesten. Het landschap ging in januari 2025 gecontroleerd live. Sindsdien testen wij bij elke AFAS-release of AFAS en de koppelingen goed blijven werken.',
  },
  {
    klant: 'Flynth',
    id: 'flynth',
    toonLogo: true,
    rol: 'Testcoördinator',
    periode: 'December 2025 – november 2026',
    vraag: 'Flynth adviseurs en accountants bouwde een klantportaal op AFAS OutSite. De vraag: test het portaal functioneel, in de keten en met gebruikers, zodat het met vertrouwen live kan.',
    aanpakPunten: [
      'Functionele, regressie-, gebruikersacceptatie- en ketentesten gecoördineerd en uitgevoerd',
      'Getest in een Agile/Scrum-werkwijze',
      'Testactiviteiten afgestemd met teams en stakeholders',
      'Kwaliteit en risico’s inzichtelijk gemaakt',
    ],
    lastig: '',
    resultaat: 'Het klantportaal is functioneel, in de keten en door gebruikers getest en staat live.',
    cijfers: [
      { waarde: '4', label: 'soorten testen gecoördineerd' },
      { waarde: 'meerdere', label: 'vestigingen in de acceptatietest' },
      { waarde: 'live', label: 'klantportaal op AFAS OutSite' },
    ],
    getest: ['Functionele testen', 'Regressietesten', 'Ketentesten', 'Gebruikersacceptatietesten op meerdere vestigingen in Nederland'],
    logo: '/img/klanten/flynth.png',
    sector: 'Adviseurs en accountants',
    titel: 'Een klantportaal op AFAS OutSite',
    kort: 'Flynth bouwde een klantportaal op AFAS OutSite. Wij coördineerden de testen, met acceptatietesten op meerdere vestigingen in Nederland. Het portaal staat live.',
    tekst:
      'Voor het klantportaal van Flynth coördineerden en voerden wij de functionele, regressie-, keten- en gebruikersacceptatietesten uit, in een Agile-werkwijze. De acceptatietesten liepen op meerdere vestigingen in Nederland. Het portaal staat live.',
  },
  {
    klant: 'A2-gemeenten',
    id: 'a2-gemeenten',
    toonLogo: true,
    rol: 'Testcoördinator en voorzitter van de werkgroep Test & Acceptatie',
    periode: 'Augustus 2025 – augustus 2026',
    vraag: 'De Samenwerking A2-gemeenten voerde in het EHRM-project AFAS Profit in om de HR-processen te uniformeren en te digitaliseren. De vraag: een testaanpak waar alle betrokken partijen achter staan.',
    aanpakPunten: [
      'Testplannen en testscripts opgesteld en afgestemd',
      'Functionele, gebruikersacceptatie- en ketentesten voorbereid en gecoördineerd',
      'Afgestemd met projectteam, leveranciers en key-users',
      'Bevindingenbeheer en testrapportages met inzicht in kwaliteit en risico’s',
    ],
    lastig: '',
    resultaat: 'Een gedragen testaanpak. De gemeenten zijn live met AFAS.',
    cijfers: [
      { waarde: '12', label: 'maanden testcoördinatie' },
      { waarde: '3', label: 'soorten testen gecoördineerd' },
      { waarde: 'live', label: 'met AFAS Profit' },
    ],
    getest: ['Functionele testen', 'Ketentesten', 'Gebruikersacceptatietesten'],
    logo: '/img/klanten/a2-gemeenten.svg',
    sector: 'Overheid',
    titel: 'HR-processen uniform en digitaal',
    kort: 'De A2-gemeenten voerden AFAS Profit in voor uniforme, digitale HR-processen. Wij waren testcoördinator en voorzitter van de werkgroep Test & Acceptatie. Het resultaat: een gedragen testaanpak, en de gemeenten zijn live met AFAS.',
    tekst:
      'De A2-gemeenten voerden AFAS Profit in om hun HR-processen te uniformeren en te digitaliseren. Wij waren testcoördinator en voorzitter van de werkgroep Test & Acceptatie. Het resultaat: een gedragen testaanpak, en de gemeenten zijn live met AFAS.',
  },
] as const;

// AFAS: een eigen pagina onder Expertise. QFocus test AFAS-implementaties; geen partnerschap of certificering van AFAS claimen.
export const afas = {
  hulp: [
    'Een testaanpak en testplan voor de implementatie, gebaseerd op de risico’s',
    'Functionele en gebruikersacceptatietesten, samen met key-users',
    'Controle van de dataconversie',
    'Ketentests over systeemgrenzen heen, zoals de verloning of koppelingen met andere systemen',
    'Bevindingenbeheer en rapportages die laten zien wat is getest en welke risico’s er zijn',
    'Handleidingen, instructiekaarten en trainingen voor gebruikers',
  ],
  onderdelen: 'AFAS Profit, InSite, OutSite en de Pocket-app.',
  // Zwaartepunt (Norbert 29-12): AFAS-releases testen met een vaste aanpak. Eigen werkwijze van QFocus, geen methode of keurmerk
  // van AFAS. Geen vaste sets, sjablonen, doorlooptijden, percentages, prijzen of abonnementen beloven.
  // Bron releasenotes en updatedatum: help.afas.nl (Releasenotes raadplegen; Hoe kan ik de updatedatum aanpassen?). Geen frequentie noemen.
  // Vaste onderdelen (Norbert 29-12). Geen toolnaam noemen (Norbert: TestMonitor nergens op de site).
  // Bevestigd door Norbert 29-12: er is een standaard uitgebreide regressieset, o.a. voor AFAS HR en ERP. Noem geen andere onderdelen of aantallen.
  krijgt: [
    { titel: 'Regressiescenario’s', tekst: 'Een uitgebreide standaardset, onder andere voor AFAS HR en ERP, aangevuld met jouw inrichting en koppelingen.' },
    { titel: 'Eén plek voor alle bevindingen', tekst: 'Met status, prioriteit en wie het oplost, zodat niets tussen wal en schip valt.' },
    { titel: 'Een helder overzicht', tekst: 'Van wat er is getest en wat nog openstaat, zodat jij kunt besluiten.' },
  ],
  releaseStappen: [
    { titel: 'Bekijken wat er verandert', tekst: 'Wij lezen de releasenotes en bepalen wat de wijzigingen raken: welke processen, inrichting en koppelingen.' },
    { titel: 'Bepalen wat je test', tekst: 'Wij werken met een uitgebreide standaardset regressiescenario’s, onder andere voor AFAS HR en ERP, aangevuld met jouw eigen inrichting en koppelingen. Op basis van de risico’s kiezen wij wat deze keer getest moet worden, en wat niet.' },
    { titel: 'Regressietesten', tekst: 'Samen met de key-users voeren wij de gekozen scenario’s uit en testen wij of de belangrijkste processen en koppelingen goed blijven werken.' },
    { titel: 'Opvolgen en adviseren', tekst: 'Wij volgen de bevindingen op en geven een advies voor de overgang naar de nieuwe versie.' },
  ],
  // AFAS invoeren: dezelfde vijf stappen als op Aanpak, kort. "Bewezen" alleen met CV-feiten: Asito, Flynth en A2-gemeenten zijn live.
  stappen: [
    { titel: 'Risico’s bepalen', tekst: 'Per proces, samen met de key-users.' },
    { titel: 'Testaanpak maken', tekst: 'Van inrichting en dataconversie tot koppelingen en hele processen.' },
    { titel: 'Samen testen', tekst: 'Key-users begeleiden, de dataconversie controleren en de keten testen, zoals de verloning.' },
    { titel: 'Klaar voor livegang', tekst: 'Een advies voor het go/no-go-besluit. Je weet vooraf waar je staat.' },
    { titel: 'Goed blijven in beheer', tekst: 'Daarna elke AFAS-release testen met de vaste aanpak hierboven.' },
  ],
} as const;

// Over ons (Norbert 29-12): wij-vorm over waar QFocus voor staat, zonder Norberts naam of persoonlijke verhaal.
// Noem geen aantal medewerkers of functies die er niet zijn, en geen startdatum van QFocus.
export const over = {
  kernwaarden: [
    { titel: 'Vakmanschap', tekst: 'Wij doen ons werk goed, ook waar niemand kijkt.' },
    { titel: 'Eerlijk', tekst: 'Wij zeggen wat er is getest, wat niet, en welke risico’s er nog zijn.' },
    { titel: 'Samen', tekst: 'Wij brengen business, IT en leveranciers bij elkaar.' },
    { titel: 'Rust en structuur', tekst: 'Wij houden overzicht, juist als het spannend wordt.' },
  ],
  ervaring: [
    {
      titel: 'AFAS-implementaties testen',
      tekst:
        'Onder meer bij Asito, Flynth en de A2-gemeenten: HR en salarisverwerking, procesvernieuwing met meerdere systemen en een klantportaal op AFAS OutSite. Van acceptatie- en ketentest tot regressietests bij elke release.',
    },
    {
      titel: 'Overheid en dienstverlening',
      tekst:
        'Acceptatietesten met key-users en een generieke testaanpak waarmee functioneel beheerders gerichter testen en hun resultaten vastleggen.',
    },
    {
      titel: 'Techniek en automatisering',
      tekst:
        'Systeem- en integratietesten aan boord van marineschepen, testautomatisering voor kassasystemen en webapplicaties, en testen in DevOps-teams.',
    },
    {
      titel: 'Training en coaching',
      tekst:
        'TMap-trainingen, testtrainingen in zorg en verzekeringen, Scrum-coaching en het begeleiden van verbetertrajecten in het testproces.',
    },
  ],
  sectoren: 'Overheid, onderwijs, zorg en welzijn, defensie, accountancy, openbaar vervoer, transport en logistiek, facilitaire dienstverlening, HR en horeca.',
  methoden: 'Wij werken met TMap en ISTQB, in Agile- en Scrum-teams en in lijnorganisaties.',
  kennis: 'gecertificeerd in TMap NEXT Test Manager, ISTQB Advanced Technical Test Analyst en Professional Scrum Master.',
} as const;

export const meta: Record<Route, { titel: string; beschrijving: string }> = {
  '/': {
    titel: 'QFocus | Grip op kwaliteit van software en processen',
    beschrijving:
      'Een softwareoplossing moet waarde leveren en vertrouwen geven. QFocus test AFAS-implementaties, nieuwe releases en hele ketens, en maakt handleidingen en instructiekaarten.',
  },
  '/expertise': {
    titel: 'Expertise | QFocus',
    beschrijving:
      'Testmanagement en testcoördinatie, acceptatie-, keten- en regressietesten en testprocesverbetering. Wij brengen structuur in het testen en maken risico’s zichtbaar.',
  },
  '/expertise/praktijkcases': {
    titel: 'Praktijkcases | QFocus',
    beschrijving:
      'Praktijkcases van QFocus: hoe wij bij Asito, Flynth en de A2-gemeenten het testen opzetten en coördineerden, van de vraag tot een gecontroleerde livegang met AFAS.',
  },
  '/expertise/afas': {
    titel: 'AFAS-implementaties testen | QFocus',
    beschrijving:
      'QFocus test AFAS-implementaties: van testaanpak, acceptatie- en ketentest tot regressietests bij elke nieuwe release. Zo werkt niet alleen AFAS, maar het hele proces.',
  },
  '/over-ons': {
    titel: 'Over ons | QFocus',
    beschrijving:
      'Sinds 2007 in het testvak, in veel domeinen en sectoren. QFocus wil software die waarde levert en vertrouwen geeft.',
  },
  '/aanpak': {
    titel: 'Onze aanpak | QFocus',
    beschrijving:
      'Zo werkt QFocus in vijf stappen: risico’s bepalen, testaanpak maken, samen testen, klaar voor livegang en goed blijven in beheer.',
  },
  '/privacy': {
    titel: 'Privacyverklaring | QFocus',
    beschrijving: 'Hoe QFocus B.V. omgaat met persoonsgegevens via deze website, en wat jouw rechten zijn.',
  },
  '/contact': {
    titel: 'Contact | QFocus',
    beschrijving: 'Bespreek jouw kwaliteitsvraag met QFocus. Mail naar info@qfocus.nl.',
  },
};
