# QFocus.nl website: afspraken voor wie aan deze code werkt

Website van QFocus B.V., specialist in softwaretesten en softwarekwaliteit. React, Vite en Tailwind CSS, gehost op Netlify.

## Werkafspraken

1. **Pull requests.** Elke wijziging gaat via een pull request, nooit direct op `main`.
2. **Eerst zelf testen.** Bouw (`npm run build`) en bekijk de site zelf in een browser, op desktop- en mobiele breedte. Norbert test daarna lokaal met `test-lokaal.bat` voordat iets live gaat.
3. **Geen automatische deploys.** Koppel Netlify niet aan GitHub. Norbert zet zelf live, na zijn akkoord.
4. **Altijd de nieuwste versie.** Haal eerst de nieuwste versie op (`git pull`) voordat je begint: er wordt met meerdere tools aan gewerkt.
5. **Fasen met akkoord.** Analyse, ontwerp, realisatie, testen en uitbreiding volgen elkaar op. Start een volgende fase pas na akkoord van Norbert.

## Inhoud en huisstijl

- Huisstijl (VanSonja, juni 2025): donkerblauw `#2E2A54`, oranjerood `#E7411B`, wit; verhouding 50% wit, 35% blauw, 15% oranjerood. Koppen Urbanist ExtraBold, subtitels Urbanist Light, tekst Open Sans Regular.
- Gebruik alleen de officiële logo's, ongewijzigd. Op donkere vlakken de rood-witte variant.
- Contrast: wit op oranjerood is 4,06:1. Oranjerood dus alleen voor grote tekst (vanaf 24 px, of 19 px vet), vormen en accenten; knoptekst 19 px vet.
- Schrijf in de wij-vorm en spreek de lezer aan met jouw. Zakelijk en concreet, zonder overdreven claims.
- Verzin niets: geen klanten, klantlogo's, cijfers, reviews, certificeringen of contactgegevens. Bevestigd: `norbert@qfocus.nl` en de LinkedIn-bedrijfspagina (zie `src/content/site.ts`).
- Norberts ervaring (CV) mag in grote lijnen in de teksten terugkomen: soorten trajecten, sectoren en vakgebieden. Geen klantnamen, geen persoonlijk profiel, geen opsomming van tools of certificaten.
- Noem geen testtoolmerken (zoals TestMonitor) in de teksten.
- Alle teksten staan in `src/content/site.ts`.

## Lokaal testen

Dubbelklik op `test-lokaal.bat` (Windows). Het venster installeert de eerste keer de onderdelen (`npm ci`), bouwt de site (`npm run build`) en start een kleine webserver op http://localhost:8810/. De browser opent vanzelf. Laat het venster open zolang je test; sluit het om te stoppen. Nodig: Node.js (LTS).

De server (`tools/test-lokaal.ps1`) komt uit de KidsTrainer-repositories en draait op de PowerShell die in Windows zit. Hij serveert de map `dist` en zet caching uit, zodat je na een wijziging meteen de nieuwe versie ziet.

Alleen de gebouwde map `dist` wordt gepubliceerd; `test-lokaal.bat` en `tools/` gaan nooit live.

## Routes

De app kent `/`, `/expertise`, `/aanpak` en `/contact`. Na de build schrijft `vite.config.ts` voor elke route een eigen `index.html` met de titel en beschrijving uit `meta` in `src/content/site.ts`, zodat een directe link of verversen werkt, lokaal en op Netlify. Voeg je een route toe, zet hem dan in `meta` en in `paginas` in `src/main.tsx`.

## Techniek

- React 19, TypeScript, Vite, Tailwind CSS 4. `npm run build` controleert eerst de types.
- Designtokens (kleuren, lettertypen) staan in `src/styles/index.css` onder `@theme`.
- Lettertypen staan lokaal in `src/assets/fonts` (SIL OFL 1.1); er is geen verbinding met Google Fonts.
- Foto's staan als WebP in `public/img`, in de paarse duotoon uit de huisstijl, in 480 en 800 px.

## Ontwerprichtingen (tijdelijk)

`ontwerp/` bevat de twee ontwerprichtingen voor de homepage als losse testpagina's (`/ontwerp/`, met `noindex`). Ze dienen alleen om te kiezen. Ze komen wel in `dist` terecht: haal `ontwerp/` en `public/ontwerp/` weg voordat de site live gaat.
