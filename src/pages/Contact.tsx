import { contact } from '../content/site';
import { PaginaKop } from '../components/PaginaKop';

export function Contact() {
  return (
    <PaginaKop
      titel={<>Een goed gesprek. <span className="text-focus">Een heldere start.</span></>}
      inleiding="Wil je meer grip op testen en softwarekwaliteit? Vertel ons waar je tegenaan loopt of waar je meer over wilt weten. Samen verkennen wij hoe QFocus kan helpen."
      beeld="contact-kop"
      alt="Twee mensen in een ontspannen gesprek aan tafel met koffie"
    >
      <div className="mt-12">
        <h2 className="font-sans text-[16px] font-bold text-op-navy">Mail ons</h2>
        <a
          href={`mailto:${contact.email}`}
          className="focus-streep mt-2 inline-block font-display text-[clamp(30px,3.6vw,48px)] font-extrabold break-all text-white"
        >
          {contact.email}
        </a>
        <p className="mt-6">
          <a href={contact.linkedin} rel="noopener" className="focus-streep font-semibold text-white">
            Volg QFocus op LinkedIn
          </a>
        </p>
      </div>
    </PaginaKop>
  );
}
