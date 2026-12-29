import { Container, H2 } from '../components/Kop';
import { Knop } from '../components/Knop';

export function NietGevonden() {
  return (
    <Container className="py-28">
      <H2>Deze pagina bestaat niet.</H2>
      <p className="mt-6 mb-10 text-tekst">Misschien is de link veranderd. Ga terug naar de homepage.</p>
      <Knop href="/">Naar de homepage</Knop>
    </Container>
  );
}
