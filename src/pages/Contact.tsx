import { contact } from '../content/site';
import { Container } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { Foto } from '../components/Foto';

// Contact zonder formulier: mail en LinkedIn.
export function Contact() {
  return (
    <>
      <PaginaKop
        label="Contact"
        titel={<>Plan een kennismaking<span className="text-focus">.</span></>}
        inleiding="Benieuwd wat wij voor jouw project of organisatie kunnen betekenen? Vertel ons waar je tegenaan loopt. Samen verkennen wij hoe QFocus kan helpen."
      />
      <Container className="pb-20 md:pb-28">
        <div className="grid gap-12 border-t-4 border-navy pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-bold tracking-[0.14em] text-navy uppercase">Mail ons</p>
            <a
              href={`mailto:${contact.email}`}
              className="focus-streep mt-4 inline-block font-display text-[clamp(36px,5vw,72px)] leading-none font-extrabold tracking-[-0.03em] break-all text-navy hover:text-focus-donker"
            >
              {contact.email}
            </a>
            <p className="mt-6 max-w-[520px] text-[19px] text-tekst">
              Vertel kort waar je tegenaan loopt, dan nemen wij contact met je op.
            </p>
            <dl className="mt-12 grid gap-8 border-t border-lijn pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-[14px] font-bold tracking-[0.14em] text-navy uppercase">Volg ons</dt>
                <dd className="mt-3">
                  <a href={contact.linkedin} rel="noopener" className="focus-streep text-[19px] font-semibold text-navy hover:text-focus-donker">
                    QFocus op LinkedIn
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] font-bold tracking-[0.14em] text-navy uppercase">Gegevens</dt>
                <dd className="mt-3 text-[17px] text-tekst">
                  QFocus B.V.
                  <br />
                  KvK {contact.kvk}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-5">
            <Foto
              beeld="contact-kop"
              alt="Twee mensen in een ontspannen gesprek aan tafel met koffie"
              prioriteit
              sizes="(min-width: 1024px) 460px, 100vw"
              className="aspect-[4/3] w-full rounded-2xl lg:aspect-[4/5]"
            />
          </div>
        </div>
      </Container>
    </>
  );
}
