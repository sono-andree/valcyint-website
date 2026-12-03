<h1><img src="assets/valcy-games-logo-transparent.png" alt="VALCY Games" width="245"></h1>

Sito ufficiale di VALCY Games, realizzato con HTML, CSS e JavaScript. La home raccoglie STRYKE, le mappe del gioco, le novità e il VALCY Launcher. La pagina studio.html presenta lo studio, i progetti pubblicati e le risorse per i giocatori.

## Sviluppo locale

Avvia un server statico dalla radice del repository, ad esempio:

    npx --yes serve .

## Immagini

- Copertina di STRYKE basata su una scena di Darsena Nord renderizzata in Unreal Engine, con logo e posa ritoccati.
- Le quattro immagini della galleria sono render delle mappe del progetto.
- I loghi di VALCY Games e del launcher provengono dagli asset dello studio.

## Download e pubblicazione

I link HTTPS di STRYKE e VALCY Launcher per Windows si configurano in config.js. Il sito è statico e non richiede un passaggio di build.

Il repository sono-andree/valcyint-website si può pubblicare su Vercel con il preset Other, la directory radice del repository e il comando di build vuoto. Quando il progetto è collegato a GitHub, le push su main avviano il deploy.
