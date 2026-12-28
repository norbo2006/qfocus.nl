import type { ReactNode } from 'react';
import { contact } from '../content/site';
import { Container, H1 } from '../components/Kop';

// CONCEPT. De punten in <Open> moet Norbert bevestigen voordat de site live gaat; haal daarna de conceptmelding weg.
// Netlify-gegevens uit de Netlify Privacy Statement (par. 13) en de Netlify DPA (par. 14 en Exhibit II), bekeken 28-12-2026.
// Gebaseerd op wat de site echt doet (gecontroleerd 28-12-2026): geen formulier, geen cookies, geen statistieken,
// lettertypen en beelden staan op de eigen server, alleen een mailto-link en een link naar LinkedIn. Hosting: Netlify.
function Open({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-[#FDE3DB] px-1 text-navy">{children}</mark>;
}

function Blok({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="border-t border-lijn py-10">
      <h2 className="text-[clamp(26px,2.6vw,34px)] leading-tight">{titel}</h2>
      <div className="mt-4 max-w-[720px] space-y-4 text-tekst">{children}</div>
    </section>
  );
}

export function Privacy() {
  return (
    <>
      <section className="bg-navy text-white">
        <Container className="pt-8 pb-16 md:pb-20">
          <H1 className="text-[clamp(44px,6vw,88px)]">
            Privacy&shy;verklaring<span className="text-focus">.</span>
          </H1>
          <p className="mt-6 max-w-[640px] font-display text-[clamp(20px,2vw,24px)] font-light">
            Wij gaan zorgvuldig om met jouw gegevens en verwerken niet meer dan nodig. Hier lees je wat wij vastleggen, waarom en
            wat jouw rechten zijn.
          </p>
        </Container>
      </section>
      <Container className="py-16 md:py-20">
        <p className="mb-10 max-w-[720px] rounded-2xl border border-focus p-5 text-navy">
          <strong>Concept.</strong> De <Open>gemarkeerde punten</Open> moeten nog worden bevestigd voordat deze verklaring
          geldt.
        </p>

        <Blok titel="Wie zijn wij">
          <p>
            QFocus B.V. is verantwoordelijk voor de verwerking van persoonsgegevens via deze website. Ons KvK-nummer is{' '}
            {contact.kvk}. Vragen over privacy stel je via{' '}
            <a href={`mailto:${contact.email}`} className="focus-streep font-semibold text-navy">
              {contact.email}
            </a>
            .
          </p>
        </Blok>

        <Blok titel="Welke gegevens wij verwerken en waarom">
          <p>
            <strong className="text-navy">Als je ons mailt.</strong> Wij gebruiken je naam, e-mailadres en wat je zelf in je
            bericht zet om je vraag te beantwoorden en contact met je te houden. Dat doen wij op basis van ons gerechtvaardigd
            belang om vragen te beantwoorden, of omdat het nodig is om een opdracht voor te bereiden als je vraag daarover gaat.
          </p>
          <p>
            <strong className="text-navy">Als je de website bezoekt.</strong> Onze hostingpartij legt technische gegevens vast,
            zoals je IP-adres, het tijdstip, de opgevraagde pagina en het type browser. Dat is nodig om de website veilig en
            werkend te houden. Dat doen wij op basis van ons gerechtvaardigd belang.
          </p>
          <p>Wij verwerken geen bijzondere persoonsgegevens via deze website.</p>
        </Blok>

        <Blok titel="Geen cookies, geen statistieken">
          <p>
            Deze website plaatst geen cookies en gebruikt geen statistieken of advertentiediensten. Er is geen contactformulier.
            Lettertypen en afbeeldingen staan op onze eigen server, dus je bezoek wordt niet doorgegeven aan bijvoorbeeld Google.
          </p>
          <p>
            Klik je door naar onze pagina op LinkedIn, dan geldt daar de privacyverklaring van LinkedIn.
          </p>
        </Blok>

        <Blok titel="Met wie wij gegevens delen">
          <p>
            Wij verkopen geen gegevens en delen ze alleen als dat nodig is. De website draait bij Netlify, dat voor ons de
            hosting verzorgt. Je e-mail komt binnen bij onze e-mailprovider, <Open>naam e-mailprovider</Open>. Met deze partijen
            hebben wij afspraken over de bescherming van je gegevens.
          </p>
          <p>
            Netlify is gevestigd in de Verenigde Staten. Gegevens kunnen daardoor buiten de Europese Unie worden verwerkt. Netlify
            is gecertificeerd onder het EU-VS Data Privacy Framework, dat de Europese Commissie als passende waarborg heeft
            erkend. Vervalt dat, dan gelden de modelcontractbepalingen van de EU uit de verwerkersovereenkomst van Netlify.
          </p>
        </Blok>

        <Blok titel="Hoe lang wij gegevens bewaren">
          <p>
            E-mails bewaren wij niet langer dan nodig is om je vraag af te handelen en contact te houden, en uiterlijk{' '}
            <Open>termijn, bijvoorbeeld twee jaar na het laatste contact</Open>. Leidt je vraag tot een opdracht, dan bewaren
            wij gegevens zo lang als de wet voorschrijft, zoals de fiscale bewaarplicht van zeven jaar.
          </p>
          <p>
            Netlify bewaart de toegangslogs van de website 30 dagen, en daarna in een archief tot 13 maanden. Gegevens die
            nodig zijn om misbruik en aanvallen te bestrijden, kan Netlify langer bewaren.
          </p>
        </Blok>

        <Blok titel="Beveiliging">
          <p>
            De website werkt alleen via een beveiligde verbinding (https). Wij nemen passende maatregelen om je gegevens te
            beschermen tegen verlies en misbruik.
          </p>
        </Blok>

        <Blok titel="Jouw rechten">
          <p>
            Je mag je gegevens inzien, laten verbeteren of laten verwijderen. Ook kun je bezwaar maken, de verwerking laten
            beperken of je gegevens laten overdragen. Stuur je verzoek naar{' '}
            <a href={`mailto:${contact.email}`} className="focus-streep font-semibold text-navy">
              {contact.email}
            </a>
            . Wij reageren binnen een maand.
          </p>
          <p>
            Ben je het niet eens met hoe wij met je gegevens omgaan, laat het ons dan weten. Je kunt ook een klacht indienen bij
            de Autoriteit Persoonsgegevens, via{' '}
            <a href="https://autoriteitpersoonsgegevens.nl" rel="noopener" className="focus-streep font-semibold text-navy">
              autoriteitpersoonsgegevens.nl
            </a>
            .
          </p>
        </Blok>

        <Blok titel="Wijzigingen">
          <p>
            Wij kunnen deze verklaring aanpassen. De nieuwste versie staat altijd op deze pagina. Laatst gewijzigd:{' '}
            <Open>datum bij livegang</Open>.
          </p>
        </Blok>
      </Container>
    </>
  );
}
