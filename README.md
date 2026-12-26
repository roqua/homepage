# RoQua – Licht

Statische Nederlandstalige site met Astro. Gebruik Node.js 24 en npm.

```sh
npm ci && npm run build
```

Serveer de inhoud van `output/` vanaf de root van een statische webserver. Gebruik
`404.html` als foutpagina. Voor de oude adressen staan er HTML-verwijzingen in
de uitvoer. De lettertypen Young Serif en Public Sans komen uit de npm-pakketten
van Fontsource en worden lokaal geserveerd.

`npm run dev` start de ontwikkelomgeving op poort 4480.

De tijdlijn staat in `src/data/tijdlijn.json`, op volgorde van weergave.
De kaart in `src/data/kaart.json` is afkomstig uit ontwerp 5, op basis van
provinciegrenzen van CBS/Kadaster (2024) via cartomap.github.io/nl.
