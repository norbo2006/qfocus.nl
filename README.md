# QFocus.nl

Website van QFocus B.V. React + TypeScript + Vite + Tailwind CSS.

## Lokaal testen

Windows: dubbelklik op `test-lokaal.bat`. De site opent op http://localhost:8810/. Nodig: Node.js (LTS).

Zelf vanuit een terminal:

```sh
npm ci
npm run dev        # ontwikkelserver met live verversen
npm run build      # productiebuild in dist/
npm run preview    # bekijk de build
```

De twee ontwerprichtingen voor de homepage staan op `/ontwerp/`.

Afspraken voor wie aan de code werkt: zie `AGENTS.md`.

## Bekende beperkingen

- Contact is een `mailto:`-link naar norbert@qfocus.nl; er is geen formulier.
- KvK-nummer en privacyverklaring ontbreken nog.
- De foto's zijn gegenereerde illustraties (geen echte medewerkers of klanten), bewerkt in de paarse duotoon van de huisstijl.
