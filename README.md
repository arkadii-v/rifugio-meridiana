# Rifugio Meridiana

> Il sito di un rifugio inventato nelle Dolomiti: scegli un percorso, prepara la giornata, guarda il meteo vero.

**Sito online:** <https://arkadii-v.github.io/rifugio-meridiana/>

Progetto di esempio di un corso. Il rifugio e i percorsi non esistono: non usarli per un'escursione vera. Le montagne delle foto sono vere.

![Schermata del sito: le Tre Cime e la linea delle ore](img/schermata.webp)

## Che cosa fa

- Mostra cinque percorsi su cartelli di montagna e li filtra per difficoltà
- Calcola la giornata: ora di partenza, pause, ora di ritorno, avviso se torni con il buio
- Legge il meteo di adesso e di domani e cambia la vista dalla finestra

## Come si usa

Apri il sito online, oppure scarica il progetto e apri `index.html` nel browser. Non serve installare niente. Per il meteo serve Internet.

## Struttura

| File | A cosa serve |
|---|---|
| `index.html` | Il contenuto della pagina |
| `style.css` | Lo stile: colori, caratteri, spazi, telefono |
| `script.js` | Il comportamento: ore, percorsi, giornata, meteo |
| `img/` | Foto e icona |
| `font/` | I caratteri e le loro licenze |
| `AGENTS.md` | Le regole per l'agente |
| `docs/guida.md` | Che cosa fare, tappa per tappa |
| `docs/brief.md` | L'idea: che cosa, per chi, perché |
| `docs/spec.md` | I tre requisiti e come provarli |
| `docs/piano.md` | Le sette tappe del progetto |
| `docs/diario.md` | Come ho lavorato con l'agente |
| `docs/presentazione.md` | La traccia per la presentazione |

## Come ho lavorato con l'AI

Un agente AI ha scritto quasi tutto il codice e la prima versione dei testi. Le scelte sono di una persona: l'idea, tre requisiti, nessuna prenotazione, nessuna libreria. La prima versione del sito, un negozio di caffè, funzionava ma non era abbastanza bella, quindi il progetto è ripartito da zero. Gli errori trovati sono nel [diario](docs/diario.md).

## Crediti

Le foto sono gratuite con la [licenza di Unsplash](https://unsplash.com/it/licenza). Sono tagliate e ridotte. Nella foto del mattino il cielo è un po' più alto dell'originale.

| File | Autore | Fonte | Licenza |
|---|---|---|---|
| `img/ora-mattina.webp` | Willdwind / William Martret | [Unsplash](https://unsplash.com/photos/gray-rocky-mountain-near-green-grass-field-during-daytime-gB6hdqxoqSk) | Unsplash |
| `img/ora-tramonto.webp` | Alessio Furlan | [Unsplash](https://unsplash.com/photos/brown-rocky-mountain-under-white-clouds-during-daytime-1_w81R7vBDs) | Unsplash |
| `img/ora-sera.webp` | Nicolas Lafargue | [Unsplash](https://unsplash.com/photos/brown-rocky-mountain-under-white-clouds-during-daytime-jdpJqWO9Sx8) | Unsplash |
| `img/ora-notte.webp` | Sebastian Knoll | [Unsplash](https://unsplash.com/photos/snow-covered-mountain-during-daytime-TE_qeyiqPyc) | Unsplash |
| `img/sentiero.webp` | Giorgio Trovato | [Unsplash](https://unsplash.com/photos/a-path-leading-to-a-mountain-with-tall-grass-WGvdImSoS88) | Unsplash |
| `img/finestra.webp` | Karsten Winegeart | [Unsplash](https://unsplash.com/photos/mountains-through-window-in-schwende-rute-Mv1IcpiJ7z8) | Unsplash |
| `img/vista-mattina.webp` | Willdwind / William Martret | [Unsplash](https://unsplash.com/photos/gray-rocky-mountain-near-green-grass-field-during-daytime-gB6hdqxoqSk) | Unsplash |
| `img/vista-sera.webp` | Nicolas Lafargue | [Unsplash](https://unsplash.com/photos/brown-rocky-mountain-under-white-clouds-during-daytime-jdpJqWO9Sx8) | Unsplash |
| `img/vista-neve.webp` | Daniel Seßler | [Unsplash](https://unsplash.com/photos/brown-and-white-house-on-white-snow-covered-field-during-daytime-IMXhx6qhvf0) | Unsplash |
| `img/vista-notte.webp` | Sebastian Knoll | [Unsplash](https://unsplash.com/photos/snow-covered-mountain-during-daytime-TE_qeyiqPyc) | Unsplash |
| `img/raggi.webp` | Joao Branco | [Unsplash](https://unsplash.com/photos/a-silhouette-of-a-mountain-7tjDVSsqebc) | Unsplash |
| `img/cena.webp` | Stefan Vladimirov | [Unsplash](https://unsplash.com/photos/white-plates-with-assorted-foods-Q_Moi2xjieU) | Unsplash |
| `img/camera.webp` | Inna Nasonova | [Unsplash](https://unsplash.com/photos/rustic-wooden-room-with-a-single-bed-and-two-windows-55zLGiW40Es) | Unsplash |
| `img/colazione.webp` | Anina Fetzer | [Unsplash](https://unsplash.com/photos/breakfast-buffet-with-bread-and-cheese-GeTYEEg-ATs) | Unsplash |
| `img/stelle.webp` | Felix Rottmann | [Unsplash](https://unsplash.com/photos/a-house-in-the-snow-9ehDQuAv1q4) | Unsplash |
| `img/icona.svg` | fatta per questo progetto | – | – |
| `font/geologica.woff2` | The Geologisk Project Authors | [Google Fonts](https://fonts.google.com/specimen/Geologica) | OFL 1.1 |
| `font/barlow-400.woff2`, `font/barlow-700.woff2` | The Barlow Project Authors | [Google Fonts](https://fonts.google.com/specimen/Barlow+Semi+Condensed) | OFL 1.1 |
| Dati del meteo | Open-Meteo | [open-meteo.com](https://open-meteo.com/) | CC BY 4.0 |
