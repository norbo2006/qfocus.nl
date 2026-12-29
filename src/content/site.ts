// Alle teksten en vaste gegevens van de site op één plek.
// Verzin hier niets: geen klanten, cijfers, certificeringen of contactgegevens.

export const contact = {
  email: 'info@qfocus.nl',
  linkedin: 'https://www.linkedin.com/company/qfocusbv/',
  kvk: '95853618',
} as const;

export type Route = '/' | '/expertise' | '/expertise/afas' | '/aanpak' | '/over-ons' | '/contact' | '/privacy';

export const navigatie: { label: string; href: string; route?: Route }[] = [
  { label: 'Expertise', href: '/expertise', route: '/expertise' },
  { label: 'Aanpak', href: '/aanpak', route: '/aanpak' },
  { label: 'Over ons', href: '/over-ons', route: '/over-ons' },
];

export type Vakgebied = {
  id: string;
  titel: string;
  tekst: string;
  werkzaamheden: string[];
};

export const vakgebieden: Vakgebied[] = [
  {
    id: 'testmanagement',
    titel: 'Testmanagement',
    tekst:
      'Van risico naar richting. Wij verbinden kwaliteitsdoelen aan een heldere teststrategie en zorgen dat iedereen weet wat er getest wordt, waarom en wanneer.',
    werkzaamheden: [
      'Productrisicoanalyse en teststrategie, samen met de stakeholders',
      'Scope, planning en kwaliteitscriteria afstemmen',
      'Onderbouwde besluitvorming over de oplevering',
    ],
  },
  {
    id: 'testcoordinatie',
    titel: 'Testcoördinatie',
    tekst:
      'Overzicht in de uitvoering. Wij brengen projectteams, key-users, leveranciers en beheer bij elkaar en houden de planning en afhankelijkheden in de hand.',
    werkzaamheden: [
      'Testplannen en testscripts opstellen en afstemmen',
      'Werkgroepen voor test en acceptatie leiden',
      'Voortgang bewaken en knelpunten opvolgen',
    ],
  },
  {
    id: 'bevindingenbeheer',
    titel: 'Bevindingenbeheer',
    tekst:
      'Wij richten bevindingenbeheer in en begeleiden de registratie, classificatie, prioritering en opvolging. Met duidelijke afspraken over eigenaarschap, herstel en hertesten houden wij overzicht tot en met de afhandeling. Zo weet iedereen welke bevindingen ertoe doen en wie aan zet is.',
    werkzaamheden: [
      'Registratie en classificatie helder inrichten, in de tooling die er al is',
      'Prioriteit, eigenaarschap en status zichtbaar maken',
      'Herstel, hertesten en afsluiting opvolgen',
    ],
  },
  {
    id: 'kwaliteitsrapportages',
    titel: 'Kwaliteitsrapportages',
    tekst:
      'Wij vertalen testresultaten en bevindingen naar heldere rapportages over voortgang, ernst en status. Zo krijgen teams en stakeholders inzicht in openstaande risico’s en een onderbouwde basis voor de opleverbeslissing.',
    werkzaamheden: [
      'Testdekking, uitvoering en voortgang rapporteren',
      'Bevindingen naar ernst, prioriteit en status tonen',
      'Resterende risico’s duiden voor de opleverbeslissing',
    ],
  },
  {
    id: 'acceptatie-ketentesten',
    titel: 'Acceptatie- en ketentesten',
    tekst:
      'Zekerheid over het geheel. Wij testen vanuit de gebruiker en over systeemgrenzen heen, bijvoorbeeld bij de invoering van AFAS Profit of een ander ERP-pakket, en blijven dat doen na de livegang.',
    werkzaamheden: [
      'Gebruikersacceptatietesten samen met key-users',
      'Koppelingen en gegevensstromen tussen systemen controleren',
      'Keten- en regressietests in de releasekalender van de beheerorganisatie',
    ],
  },
  {
    id: 'testautomatisering',
    titel: 'Testautomatisering',
    tekst:
      'Sneller feedback, meer vertrouwen. Wij automatiseren waar het waarde toevoegt, voor web, API en mobiele apps, en bouwen regressietests die het team zelf kan onderhouden. Slimme hulpmiddelen, waaronder AI, helpen ons daarbij.',
    werkzaamheden: [
      'Waardevolle tests selecteren voor automatisering',
      'Behaviour Driven Development en API-tests opzetten',
      'Een stabiele regressieset die meedraait in de pijplijn',
    ],
  },
  {
    id: 'quality-engineering',
    titel: 'Quality Engineering',
    tekst:
      'Kwaliteit vanaf het begin. Wij verankeren kwaliteit in het hele ontwikkelproces: van heldere user stories met acceptatiecriteria tot snelle feedback binnen agile teams.',
    werkzaamheden: [
      'User stories en acceptatiecriteria scherp krijgen voordat er gebouwd wordt',
      'Testen inpassen in Scrum, DevOps en CI/CD',
      'Samenwerking tussen business, ontwikkeling en beheer verbeteren',
    ],
  },
  {
    id: 'training-coaching',
    titel: 'Training & coaching',
    tekst:
      'Sterkere teams, blijvend resultaat. Wij geven praktijkgerichte trainingen in gestructureerd testen en coachen teams en functioneel beheerders, zodat kwaliteit ook na ons vertrek geborgd blijft.',
    werkzaamheden: [
      'Trainingen op basis van TMap en maatwerktrainingen, direct toepasbaar',
      'Handleidingen en instructiemateriaal voor gebruikers en beheer',
      'Coaching van testers, teams en functioneel beheerders',
      'Een generieke testaanpak die de organisatie zelf kan vasthouden',
    ],
  },
];

export type Thema = {
  titel: string;
  tekst: string;
  vakgebieden: string[];
  anker: string;
  beeld: string;
};

export const themas: Thema[] = [
  {
    titel: 'Testmanagement en coördinatie',
    tekst: 'Wij beginnen bij de risico’s, zetten het testen op en houden overzicht tot en met de livegang.',
    vakgebieden: ['Testmanagement', 'Testcoördinatie', 'Bevindingenbeheer', 'Kwaliteitsrapportages'],
    anker: 'testmanagement',
    beeld: 'thema-regie',
  },
  {
    titel: 'Software en ketens testen',
    tekst: 'Van functionele testen en ketentesten tot gebruikersacceptatietesten, vaak bij de invoering van AFAS.',
    vakgebieden: ['Acceptatie- en ketentesten', 'Testautomatisering'],
    anker: 'acceptatie-ketentesten',
    beeld: 'thema-testen',
  },
  {
    titel: 'Testen verbeteren en borgen',
    tekst: 'Wij versterken teams, helpen beheer met regressietesten bij nieuwe releases en geven trainingen op basis van TMap.',
    vakgebieden: ['Quality Engineering', 'Training & coaching'],
    anker: 'quality-engineering',
    beeld: 'thema-inzicht',
  },
];

export const aanpak = [
  {
    titel: 'Focus op de risico’s',
    kort: 'Waar fouten de meeste impact hebben, richten wij de testinspanning.',
    lang: 'Wij onderzoeken wat de software moet doen en waar fouten de meeste impact hebben. Met een productrisicoanalyse richten wij de testinspanning op wat voor jouw organisatie belangrijk is.',
  },
  {
    titel: 'Samen aan de slag',
    kort: 'Wij testen mee met key-users, leveranciers en beheer, met heldere afspraken en korte lijnen.',
    lang: 'Wij brengen structuur in het testen en helpen bij de uitvoering, samen met key-users, ontwikkelaars, leveranciers en beheer. Met heldere afspraken, korte lijnen en bruikbare feedback houden wij kwaliteit zichtbaar. Waar het helpt, gebruiken wij AI om grondiger voor te bereiden. Het oordeel blijft mensenwerk.',
  },
  {
    titel: 'Inzicht in kwaliteit',
    kort: 'Zichtbaar wat is getest, wat bevindingen betekenen en welke risico’s overblijven.',
    lang: 'Wij maken zichtbaar wat is getest, wat de bevindingen betekenen en welke risico’s overblijven. Met heldere rapportages helpen wij jouw organisatie om prioriteiten te stellen en onderbouwde keuzes te maken.',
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
    tekst:
      'Asito verving SAP door een nieuw IT-landschap met onder andere AFAS Profit, ORTEC en Dynamics CRM. Wij zetten het testtraject op en coördineerden de functionele, keten- en acceptatietesten. Het landschap ging in januari 2025 gecontroleerd live. Sindsdien testen wij bij elke AFAS-release of AFAS en de koppelingen goed blijven werken.',
  },
  {
    klant: 'Flynth',
    logo: '/img/klanten/flynth.png',
    sector: 'Adviseurs en accountants',
    titel: 'Een klantportaal op AFAS OutSite',
    tekst:
      'Voor het klantportaal van Flynth coördineerden en voerden wij de functionele, regressie-, keten- en gebruikersacceptatietesten uit, in een Agile-werkwijze. De acceptatietesten liepen op meerdere vestigingen in Nederland. Het portaal staat live.',
  },
  {
    klant: 'A2-gemeenten',
    logo: '/img/klanten/a2-gemeenten.svg',
    sector: 'Overheid',
    titel: 'HR-processen uniform en digitaal',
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
  werkwijze: [
    'Wij beginnen bij de risico’s en zetten het testen op tot en met de livegang',
    'Wij brengen rust en structuur, en zorgen dat business, IT en leveranciers elkaar begrijpen',
    'Wij testen zelf mee en helpen beheer met regressietesten bij nieuwe releases',
    'Wij versterken het testen in Agile- en Scrum-teams en in lijnorganisaties',
    'Wij geven TMap- en maatwerktrainingen, met handleidingen en instructiemateriaal',
    'Wij gebruiken AI als hulpmiddel; het oordeel blijft mensenwerk',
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
  sectoren: 'Overheid, onderwijs, zorg, defensie, accountancy, openbaar vervoer, facilitaire dienstverlening en horeca.',
  methoden: 'Wij werken met TMap en ISTQB, in Agile- en Scrum-teams en in lijnorganisaties.',
} as const;

export const meta: Record<Route, { titel: string; beschrijving: string }> = {
  '/': {
    titel: 'QFocus | Grip op kwaliteit van software en processen',
    beschrijving:
      'QFocus is jouw partner in softwaretesten en kwaliteit. Wij brengen structuur in het testen, inzicht in kwaliteit en vertrouwen in de oplevering.',
  },
  '/expertise': {
    titel: 'Expertise | QFocus',
    beschrijving:
      'Testmanagement, testcoördinatie, acceptatie- en ketentesten, testautomatisering, bevindingenbeheer, kwaliteitsrapportages en training.',
  },
  '/expertise/afas': {
    titel: 'AFAS-implementaties testen | QFocus',
    beschrijving:
      'QFocus test AFAS-implementaties: van testaanpak, acceptatie- en ketentest tot regressietests bij elke nieuwe release. Zo werkt niet alleen AFAS, maar het hele proces.',
  },
  '/over-ons': {
    titel: 'Over ons | QFocus',
    beschrijving:
      'QFocus helpt organisaties grip te krijgen op de kwaliteit van software en processen. Waar wij voor staan, hoe wij werken en waar wij ervaring mee hebben.',
  },
  '/aanpak': {
    titel: 'Onze aanpak | QFocus',
    beschrijving:
      'Focus op risico’s, samen aan de slag en inzicht in kwaliteit. Zo werkt QFocus van kwaliteitsvraag naar vertrouwen in de oplevering.',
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
