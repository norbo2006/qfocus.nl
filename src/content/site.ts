// Alle teksten en vaste gegevens van de site op één plek.
// Verzin hier niets: geen klanten, cijfers, certificeringen of contactgegevens.

export const contact = {
  email: 'norbert@qfocus.nl',
  linkedin: 'https://www.linkedin.com/company/qfocusbv/',
} as const;

export type Route = '/' | '/expertise' | '/aanpak' | '/contact';

export const navigatie: { label: string; href: string; route?: Route }[] = [
  { label: 'Visie', href: '/#visie' },
  { label: 'Expertise', href: '/expertise', route: '/expertise' },
  { label: 'Aanpak', href: '/aanpak', route: '/aanpak' },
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
    titel: 'Richting & regie',
    tekst: 'Teststrategie, testmanagement en coördinatie die zorgen voor overzicht en onderbouwde besluiten.',
    vakgebieden: ['Testmanagement', 'Testcoördinatie'],
    anker: 'testmanagement',
    beeld: 'werkplek',
  },
  {
    titel: 'Testen & verbeteren',
    tekst: 'Acceptatie- en ketentesten, testautomatisering en Quality Engineering, praktisch uitgevoerd.',
    vakgebieden: ['Acceptatie- en ketentesten', 'Testautomatisering', 'Quality Engineering', 'Training & coaching'],
    anker: 'acceptatie-ketentesten',
    beeld: 'samenwerking',
  },
  {
    titel: 'Inzicht & vertrouwen',
    tekst: 'Bevindingenbeheer en rapportages die kwaliteit, voortgang en resterende risico’s zichtbaar maken.',
    vakgebieden: ['Bevindingenbeheer', 'Kwaliteitsrapportages'],
    anker: 'bevindingenbeheer',
    beeld: 'testresultaten',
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
    kort: 'Structuur, praktische uitvoering, heldere afspraken en bruikbare feedback.',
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
  sectoren: 'Overheid, zorg en welzijn, defensie, openbaar vervoer, transport en logistiek, facilitaire dienstverlening en horeca.',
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
  '/aanpak': {
    titel: 'Onze aanpak | QFocus',
    beschrijving:
      'Focus op risico’s, samen aan de slag en inzicht in kwaliteit. Zo werkt QFocus van kwaliteitsvraag naar vertrouwen in de oplevering.',
  },
  '/contact': {
    titel: 'Contact | QFocus',
    beschrijving: 'Bespreek jouw kwaliteitsvraag met QFocus. Mail naar norbert@qfocus.nl.',
  },
};
