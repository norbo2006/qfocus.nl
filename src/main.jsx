import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const expertise = [
  ['Testmanagement', 'Van risico naar richting. Wij verbinden kwaliteitsdoelen aan een heldere teststrategie.'],
  ['Testcoördinatie', 'Overzicht in de uitvoering. Wij brengen teams, planning en afhankelijkheden bij elkaar.'],
  ['Quality Engineering', 'Kwaliteit vanaf het begin. Wij verankeren kwaliteitsdenken in het hele ontwikkelproces.'],
  ['Testautomatisering', 'Sneller feedback, meer vertrouwen. Wij automatiseren waar het waarde toevoegt.'],
  ['Acceptatie- en ketentesten', 'Zekerheid over het geheel. Wij testen vanuit de gebruiker en over systeemgrenzen heen.'],
  ['Bevindingenbeheer', 'Wij richten bevindingenbeheer in en begeleiden de registratie, prioritering en opvolging. Met duidelijke afspraken over eigenaarschap, herstel en hertesten houden wij overzicht tot en met de afhandeling.'],
  ['Kwaliteitsrapportages', 'Wij vertalen testresultaten en bevindingen naar heldere rapportages over voortgang, ernst en status. Zo krijgen teams en stakeholders inzicht in openstaande risico’s en een onderbouwde basis voor de opleverbeslissing.'],
  ['Training & coaching', 'Sterkere teams, blijvend resultaat. Wij maken kennis praktisch en direct toepasbaar.'],
];
function Wordmark({ dark = false }) { return <a className="wordmark" href="/#home" aria-label="QFocus, naar boven"><img src={dark ? "/qfocus-logo-dark.png" : "/qfocus-logo.png"} alt="QFocus" width="1200" height="260"/></a>; }
function HeroPhoto() { return <img className="hero-photo" src="/qfocus-werkplek.png" alt="Twee professionals werken samen aan software, met een laptop en schermen met code en kwaliteitsinformatie" width="902" height="574" fetchPriority="high"/>; }
const expertiseIds = ['testmanagement','testcoordinatie','quality-engineering','testautomatisering','acceptatie-ketentesten','bevindingenbeheer','kwaliteitsrapportages','training-coaching'];
const expertiseDetails = [
  ['Teststrategie en productrisicoanalyse', 'Scope, planning en kwaliteitscriteria afstemmen', 'Onderbouwde besluitvorming over de oplevering'],
  ['Testers, ontwikkelaars en stakeholders verbinden', 'Testactiviteiten en afhankelijkheden plannen', 'Voortgang bewaken en knelpunten opvolgen'],
  ['Kwaliteitscriteria vanaf de start van ontwikkeling', 'Snelle feedback binnen het team', 'Samenwerking en kwaliteitsprocessen verbeteren'],
  ['Waardevolle tests selecteren voor automatisering', 'Herhaalbare controles voor regressie', 'Een onderhoudbare aanpak die past bij het team'],
  ['Gebruikersprocessen en acceptatiecriteria testen', 'Gegevensstromen en systeemkoppelingen controleren', 'Testscenario’s afstemmen over teams heen'],
  ['Registratie en classificatie helder inrichten', 'Prioriteit, eigenaarschap en status zichtbaar maken', 'Herstel, hertesten en afsluiting opvolgen'],
  ['Testdekking, uitvoering en voortgang rapporteren', 'Bevindingen naar ernst, prioriteit en status tonen', 'Resterende risico’s duiden voor de opleverbeslissing'],
  ['Praktische begeleiding bij de dagelijkse testaanpak', 'Kennis over testen en kwaliteitsbewustzijn overdragen', 'Teams helpen verbeteringen zelfstandig vast te houden'],
];
function ExpertisePage() {
  return <><section className="shell section-space subpage-hero"><div><p className="eyebrow">Onze expertise</p><h1>De juiste expertise.<br/><span>Op het juiste moment.</span></h1><p>Van teststrategie tot uitvoering en rapportage. Wij helpen teams om risico’s te beheersen, kwaliteit zichtbaar te maken en onderbouwd op te leveren.</p><a className="button" href="/contact">Bespreek jouw kwaliteitsvraag</a></div><img className="subpage-photo" src="/qfocus-expertise.png" alt="Een softwaretester analyseert testresultaten op een beeldscherm naast een laptop met code" width="1536" height="1024"/></section><section className="expertise-detail-section"><div className="shell expertise-detail-layout"><nav className="expertise-index" aria-label="Expertise onderwerpen"><h2>Onze vakgebieden</h2>{expertise.map(([title],i)=><a key={title} href={`#${expertiseIds[i]}`}>{title}</a>)}</nav><div>{expertise.map(([title,body],i)=><article className="expertise-detail" id={expertiseIds[i]} key={title}><h2>{title}</h2><p>{body}</p><ul>{expertiseDetails[i].map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></section><section className="contact-section"><div className="shell contact-inner"><div><h2>Wat heeft jouw team nodig?</h2><p>Wij denken graag mee over de expertise die past bij jouw kwaliteitsvraag.</p></div><a className="button" href="/contact">Neem contact op</a></div></section></>;
}
function ContactPage() {
  return <section className="shell section-space contact-page-layout"><div className="contact-page-copy">
    <p className="eyebrow">Contact</p>
    <h1>Een goed gesprek.<br/><span>Een heldere start.</span></h1>
    <p className="contact-page-intro">Wil je meer grip op testen en softwarekwaliteit? Wij denken graag mee over jouw uitdaging en wat jouw organisatie nodig heeft.</p>
    <div className="contact-details"><h2>Mail ons</h2><a className="contact-email" href="mailto:norbert@qfocus.nl">norbert@qfocus.nl</a><p>Vertel ons waar je tegenaan loopt of waar je meer over wilt weten. Samen verkennen wij hoe QFocus kan helpen.</p></div>
    <a className="text-link" href="/#home">← Terug naar de homepage</a>
  </div><img className="contact-photo" src="/qfocus-samenwerking.png" alt="Twee professionals bespreken hun werk achter een laptop" width="1672" height="941"/></section>;
}
function ApproachPage() {
  return <><section className="shell section-space subpage-hero"><div><p className="eyebrow">Onze aanpak</p><h1>Focus op risico’s.<br/><span>Inzicht in kwaliteit.</span></h1><p>Wij combineren een gerichte testaanpak met praktische uitvoering. Samen met jouw team werken wij aan overzicht, bruikbare feedback en onderbouwde keuzes.</p><a className="button" href="/contact">Bespreek jouw kwaliteitsvraag</a></div><img className="subpage-photo" src="/qfocus-samenwerking.png" alt="Samen overleggen over software achter een laptop" width="1672" height="941"/></section><div className="approach-page-detail">  <section id="werkwijze" className="shell section-space approach"><div className="approach-heading"><p className="eyebrow">Onze aanpak</p><h2>Van kwaliteitsvraag naar inzicht en vertrouwen.</h2><p>Wij combineren een gerichte testaanpak met praktische uitvoering. Samen met jouw team maken wij duidelijk waar de risico’s liggen, wat aandacht vraagt en hoe de software ervoor staat.</p></div><div className="approach-blocks">{[
    ['Focus op de risico’s', 'Wij onderzoeken wat de software moet doen en waar fouten de meeste impact hebben. Zo richten wij de testinspanning op wat voor jouw organisatie belangrijk is.'],
    ['Samen aan de slag', 'Wij brengen structuur in het testen en helpen bij de uitvoering. Met heldere afspraken, korte lijnen en bruikbare feedback houden wij kwaliteit zichtbaar.'],
    ['Inzicht in kwaliteit en risico’s', 'Wij maken zichtbaar wat is getest, wat de bevindingen betekenen en welke risico’s overblijven. Met heldere rapportages helpen wij jouw organisatie om prioriteiten te stellen en onderbouwde keuzes te maken.'],
  ].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
</div><section className="contact-section"><div className="shell contact-inner"><div><h2>Waar ligt jouw kwaliteitsvraag?</h2><p>Wij denken graag mee over een aanpak die past bij jouw organisatie.</p></div><a className="button" href="/contact">Neem contact op</a></div></section></>;
}
function App() {
  const isContact = window.location.pathname.replace(/\/$/, '') === '/contact';
  const isApproach = window.location.pathname.replace(/\/$/, '') === '/aanpak';
  const isExpertise = window.location.pathname.replace(/\/$/, '') === '/expertise';
  document.title = isContact ? 'Contact | QFocus' : isExpertise ? 'Onze expertise | QFocus' : isApproach ? 'Onze aanpak | QFocus' : 'QFocus — Grip op softwarekwaliteit';
  const [menu, setMenu] = useState(false);
  const links = [['Visie','visie'],['Expertise','expertise'],['Aanpak','aanpak']];
  return <><a className="skip-link" href="#inhoud">Naar inhoud</a><header><div className="shell header-inner"><Wordmark/><nav aria-label="Hoofdnavigatie" className="desktop-nav">{links.map(([name,id])=><a key={id} href={id === 'contact' ? '/contact' : id === 'expertise' ? '/expertise' : id === 'aanpak' ? '/aanpak' : `/#${id}`}>{name}</a>)}</nav><a className="header-contact" href="/contact">Contact</a><button className="menu-toggle" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu?'Menu sluiten':'Menu openen'} onClick={()=>setMenu(!menu)}>{menu?'Sluiten ×':'Menu ☰'}</button></div>{menu&&<nav id="mobile-menu" aria-label="Mobiele navigatie">{[...links,['Contact','contact']].map(([name,id])=><a key={id} href={id === 'contact' ? '/contact' : id === 'expertise' ? '/expertise' : id === 'aanpak' ? '/aanpak' : `/#${id}`} onClick={()=>setMenu(false)}>{name}</a>)}</nav>}</header>
  <main id="inhoud">{isContact ? <ContactPage/> : isExpertise ? <ExpertisePage/> : isApproach ? <ApproachPage/> : <><div className="hero-band"><section id="home" className="hero shell"><div className="hero-copy"><h1>Grip op <span>softwarekwaliteit.</span></h1><p className="intro">Wij brengen structuur in het testen, inzicht in kwaliteit en vertrouwen in de oplevering.</p><div className="hero-actions flex flex-wrap items-center gap-6"><a className="button" href="/aanpak">Ontdek onze aanpak</a><a className="text-link" href="/expertise">Onze expertise</a></div></div><HeroPhoto/></section></div>
  <section id="visie" className="shell vision section-space"><p className="eyebrow">Onze visie</p><div><h2>Software moet meer doen<br className="desktop-break"/> dan werken.<br/><span className="muted">Het moet vertrouwen geven.</span></h2><div className="vision-copy"><p>Vertrouwen bij gebruikers, teams en organisaties. Dat vraagt om meer dan testen aan het einde. Het vraagt om aandacht voor kwaliteit bij elke stap.</p><p>Wij maken risico’s zichtbaar, brengen structuur en verbinden mensen. Zo helpen wij organisaties om onderbouwde keuzes te maken en met vertrouwen op te leveren.</p><a className="text-link" href="/aanpak">Zo maken wij het verschil</a></div></div></section>
  <section id="expertise" className="expertise-section section-space"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Onze expertise</p><h2>Grip op kwaliteit.<br/>Van strategie tot oplevering.</h2></div><a className="button" href="/expertise">Bekijk onze expertise</a></div><div className="expertise-summary">{[
    ['Richting & regie', 'Teststrategie, testmanagement en coördinatie die zorgen voor overzicht.', 'testmanagement'],
    ['Testen & verbeteren', 'Quality Engineering, automatisering en acceptatie- en ketentesten.', 'quality-engineering'],
    ['Inzicht & vertrouwen', 'Bevindingenbeheer en rapportages die kwaliteit en risico’s zichtbaar maken.', 'bevindingenbeheer'],
  ].map(([title,body,id])=><a className="expertise-summary-item" href={`/expertise#${id}`} key={title}><h3>{title}</h3><p>{body}</p></a>)}</div></div></section>
  <section id="aanpak" className="shell section-space approach-home"><div><p className="eyebrow">Onze aanpak</p><h2>Van kwaliteitsvraag naar inzicht en vertrouwen.</h2></div><div><p>Wij richten ons op de belangrijkste risico’s, werken samen met jouw team en maken kwaliteit zichtbaar.</p><a className="text-link" href="/aanpak">Lees over onze aanpak</a></div></section>
  <section id="contact" className="contact-section"><div className="shell contact-inner"><div><p className="eyebrow">Contact</p><h2>Meer vertrouwen<br/>in jouw software<span className="orange">?</span></h2><p>Wij denken graag mee over jouw kwaliteitsvraag. Een goed gesprek is de eerste stap.</p></div><a className="button light" href="/contact">Neem contact op</a></div></section>
  </>}</main><div className="footer-band"><footer className="shell site-footer">
  <div className="footer-main">
    <div className="footer-brand"><Wordmark dark/><p>Focus op kwaliteit.<br/>Ruimte voor vooruitgang.</p></div>
    <nav className="footer-nav" aria-label="Footernavigatie"><h3>QFocus</h3><a href="/#home">Home</a><a href="/#visie">Onze visie</a><a href="/expertise">Onze expertise</a><a href="/aanpak">Onze aanpak</a><a href="/contact">Contact</a></nav>
    <nav className="footer-nav footer-services" aria-label="Expertise in footer"><h3>Expertise</h3>{expertise.map(([title],i)=><a key={title} href={`/expertise#${expertiseIds[i]}`}>{title}</a>)}</nav>
    <div className="footer-conversation"><h3>Samen werken aan kwaliteit</h3><p>Een vraag over testen of softwarekwaliteit? Wij denken graag met je mee.</p><a className="footer-email" href="mailto:norbert@qfocus.nl">norbert@qfocus.nl</a><a className="footer-contact-link" href="/contact">Contact</a></div>
  </div>
  <div className="footer-bottom"><small>© {new Date().getFullYear()} QFocus</small><a href="/#home">Terug naar boven <span aria-hidden="true">↑</span></a></div>
</footer></div>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);

















