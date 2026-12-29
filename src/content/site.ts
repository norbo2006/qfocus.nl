// Alle teksten en vaste gegevens van de site op één plek.
// Verzin hier niets: geen klanten, cijfers, certificeringen of contactgegevens.

export const contact = {
  email: 'info@qfocus.nl',
  linkedin: 'https://www.linkedin.com/company/qfocusbv/',
  kvk: '95853618',
} as const;

export type Route = '/' | '/expertise' | '/expertise/afas' | '/aanpak' | '/over-ons' | '/contact' | '/privacy';

export const navigatie: { label: string; href: string; route?: Route }[] = [
  { label: 'Aanpak', href: '/aanpak', route: '/aanpak' },
  { label: 'Expertise', href: '/expertise', route: '/expertise' },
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
    titel: 'Testmanagement en coördinatie',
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
    tekst: 'Van functionele testen en ketentesten tot gebruikersacceptatietesten, vaak bij de invoering van AFAS.',
    lang: 'Wij testen vanuit de gebruiker en over systeemgrenzen heen, vaak bij de invoering van AFAS Profit of een ander ERP-pakket. Van functionele testen en ketentesten tot gebruikersacceptatietesten, en geautomatiseerd waar dat waarde toevoegt. Slimme hulpmiddelen, waaronder AI, helpen ons daarbij.',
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
    tekst: 'Wij versterken teams, helpen beheer met regressietesten bij nieuwe releases en geven trainingen op basis van TMap.',
    lang: 'Wij versterken teams, helpen beheer met regressietesten bij nieuwe releases en geven trainingen op basis van TMap. Zo blijft kwaliteit ook na de livegang geborgd, en kan de organisatie het testen zelf vasthouden.',
    vakgebieden: ['Quality Engineering', 'Training & coaching'],
    punten: [
      'Regressietesten in de releasekalender van de beheerorganisatie',
      'User stories en acceptatiecriteria scherp voordat er gebouwd wordt',
      'Testen inpassen in Scrum, DevOps en CI/CD',
      'Trainingen op basis van TMap en maatwerktrainingen, direct toepasbaar',
      'Handleidingen en instructiemateriaal voor gebruikers en beheer',
      'Coaching van testers, teams en functioneel beheerders',
    ],
    beeld: 'thema-inzicht',
    icoon: 'persoon',
  },
];

// Homepage: herkenbare situaties, vanuit de vraag van de bezoeker (tekst coordinator 29-12).
export const herkenning = [
  'Je voert AFAS of een ander systeem in en wilt zeker weten dat alles werkt voordat je live gaat.',
  'Meerdere leveranciers leveren een deel, maar niemand bewaakt het geheel.',
  'Elke nieuwe release kost beheer veel tijd, en toch gaat er soms iets mis.',
] as const;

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
    wij: 'Wij maken de teststrategie en het testplan, met scope, planning en kwaliteitscriteria. Waar het helpt, gebruiken wij AI om grondiger voor te bereiden. Het oordeel blijft mensenwerk.',
    jij: 'Jij stemt scope en planning af en wijst key-users aan.',
    oplevert: 'Een gedragen testaanpak waarin iedereen weet wat er getest wordt, waarom en wanneer.',
  },
  {
    titel: 'Samen testen',
    kort: 'Testen met key-users, leveranciers en beheer.',
    wij: 'Wij stellen testscripts op, coördineren de functionele, keten- en acceptatietesten en testen zelf mee. Bevindingen registreren en volgen wij op tot en met het hertesten.',
    jij: 'Key-users testen mee; leveranciers herstellen de bevindingen.',
    oplevert: 'Zichtbare voortgang en bevindingen die worden opgelost.',
  },
  {
    titel: 'Klaar voor livegang',
    kort: 'Een onderbouwd besluit over de livegang.',
    wij: 'Wij rapporteren wat is getest, welke bevindingen openstaan en welke risico’s overblijven, en geven een advies voor het go/no-go-besluit.',
    jij: 'Jij neemt het go/no-go-besluit, op basis van feiten.',
    oplevert: 'Een gecontroleerde livegang.',
  },
  {
    titel: 'Goed blijven in beheer',
    kort: 'Regressietesten bij elke nieuwe release, ook van AFAS.',
    wij: 'Wij testen bij nieuwe releases of alles goed blijft werken, binnen de releasekalender, en dragen een testaanpak, handleidingen en trainingen over.',
    jij: 'Beheer houdt het testen vast, met onze ondersteuning waar nodig.',
    oplevert: 'Ook na de livegang vertrouwen dat het systeem en de koppelingen blijven werken.',
  },
] as const;

export const praktijk = {
  trajecten: [
    {
      titel: 'AFAS Profit en andere ERP-pakketten',
      tekst: 'Veel van ons werk draait om AFAS: van de implementatie tot het testen van nieuwe releases.',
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
export const praktijkvoorbeelden = [
  {
    klant: 'Asito',
    logo: '/img/klanten/asito.svg',
    sector: 'Schoonmaak en facilitaire dienstverlening',
    titel: 'Een nieuw IT-landschap, gecontroleerd live',
    kort: 'Asito verving SAP door een nieuw IT-landschap met onder andere AFAS Profit. Wij zetten het testtraject op en coördineerden de testen. Het landschap ging in januari 2025 gecontroleerd live, en sindsdien testen wij elke AFAS-release.',
    tekst:
      'Asito verving SAP door een nieuw IT-landschap met onder andere AFAS Profit, ORTEC en Dynamics CRM. Wij zetten het testtraject op en coördineerden de functionele, keten- en acceptatietesten. Het landschap ging in januari 2025 gecontroleerd live. Sindsdien testen wij bij elke AFAS-release of AFAS en de koppelingen goed blijven werken.',
  },
  {
    klant: 'Flynth',
    logo: '/img/klanten/flynth.png',
    sector: 'Adviseurs en accountants',
    titel: 'Een klantportaal op AFAS OutSite',
    kort: 'Flynth bouwde een klantportaal op AFAS OutSite. Wij coördineerden de testen, met acceptatietesten op meerdere vestigingen in Nederland. Het portaal staat live.',
    tekst:
      'Voor het klantportaal van Flynth coördineerden en voerden wij de functionele, regressie-, keten- en gebruikersacceptatietesten uit, in een Agile-werkwijze. De acceptatietesten liepen op meerdere vestigingen in Nederland. Het portaal staat live.',
  },
  {
    klant: 'A2-gemeenten',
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
    'Handleidingen, instructiemateriaal en trainingen voor gebruikers',
  ],
  onderdelen: 'AFAS Profit, InSite, OutSite en de Pocket-app.',
  fases: [
    {
      titel: 'Voor de livegang',
      tekst:
        'Wij zetten het testen op vanuit de risico’s en begeleiden functionele testen, ketentesten en de gebruikersacceptatietest. Zo weet het projectteam op tijd wat goed gaat en wat nog aandacht vraagt.',
    },
    {
      titel: 'De livegang',
      tekst:
        'Een onderbouwd besluit: wat is getest, welke bevindingen staan nog open en welke risico’s blijven over. Zo gaat het nieuwe systeem gecontroleerd live.',
    },
    {
      titel: 'Na de livegang',
      tekst:
        'AFAS brengt regelmatig nieuwe releases uit. Wij testen bij elke release of AFAS en de koppelingen met andere systemen goed blijven werken, binnen de releasekalender.',
    },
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
      titel: 'AFAS-implementaties',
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
      'QFocus test software en processen, vaak bij de invoering van AFAS: van risicoanalyse en ketentesten tot regressietesten bij nieuwe releases.',
  },
  '/expertise': {
    titel: 'Expertise | QFocus',
    beschrijving:
      'Testmanagement en coördinatie, software en ketens testen, en testen verbeteren en borgen: van teststrategie en ketentesten tot testautomatisering en TMap-trainingen.',
  },
  '/expertise/afas': {
    titel: 'AFAS-implementaties testen | QFocus',
    beschrijving:
      'QFocus test AFAS-implementaties: van testaanpak, acceptatie- en ketentest tot regressietests bij elke nieuwe release. Zo werkt niet alleen AFAS, maar het hele proces.',
  },
  '/over-ons': {
    titel: 'Over ons | QFocus',
    beschrijving:
      'Jarenlange ervaring in softwaretesten in veel domeinen en sectoren, passie voor kwaliteit en de kernwaarden waar QFocus voor staat.',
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
