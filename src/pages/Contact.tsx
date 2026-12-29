import { contact } from '../content/site';
import { Container } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';

// Contact zonder formulier: mail en LinkedIn. Onder de bovenkant een wit vlak, net als op de andere pagina's,
// zodat de donkerblauwe bovenkant niet direct overloopt in de donkerblauwe footer.
export function Contact() {
  return (
    <>
      <PaginaKop
        titel={<>Bespreek jouw testvraag<span className="text-focus">.</span></>}
        inleiding="Wil je meer grip op testen en softwarekwaliteit? Vertel ons waar je tegenaan loopt of waar je meer over wilt weten. Samen verkennen wij hoe QFocus kan helpen."
        beeld="contact-kop"
        alt="Twee mensen in een ontspannen gesprek aan tafel met koffie"
      />
      <Container className="py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-lijn bg-white p-8 md:col-span-2 md:p-10">
            <h2 className="font-sans text-[16px] font-bold text-tekst">Mail ons</h2>
            <a
              href={`mailto:${contact.email}`}
              className="focus-streep mt-3 inline-block font-display text-[clamp(30px,3.6vw,48px)] font-extrabold break-all text-navy hover:text-focus-donker"
            >
              {contact.email}
            </a>
            <p className="mt-4 max-w-[520px] text-tekst">Vertel kort waar je tegenaan loopt, dan nemen wij contact met je op.</p>
          </div>
          <div className="rounded-3xl bg-vlak p-8 md:p-10">
            <h2 className="font-sans text-[16px] font-bold text-tekst">Volg ons</h2>
            <p className="mt-3">
              <a href={contact.linkedin} rel="noopener" className="focus-streep text-[20px] font-semibold text-navy">
                QFocus op LinkedIn
              </a>
            </p>
            <h2 className="mt-8 font-sans text-[16px] font-bold text-tekst">Gegevens</h2>
            <p className="mt-3 text-tekst">
              QFocus B.V.
              <br />
              KvK {contact.kvk}
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
