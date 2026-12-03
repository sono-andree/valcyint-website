# VALCY Interactive — Website V3

Sito ufficiale di **VALCY Interactive**, studio indipendente che sviluppa **STRYKE** e **VALCY Launcher**.

Questa V3 non è una pagina mockup: è un sito statico responsive con navigazione accessibile e codice utilizzabile per la pubblicazione, senza framework e senza build step.

## Struttura

- index.html — tutte le sezioni: hero, STRYKE, studio, launcher, avanzamento e footer
- styles.css — design system e layout responsive dark/editoriale
- site.js — menu mobile, animazioni leggere, barra scroll e configurazione del download
- config.js — indirizzo dell'installer Windows
- assets/valcy-mark.svg — logo V originale, vettoriale
- assets/stryke-mark.svg — icona S originale, vettoriale
- assets/stryke-art.svg — artwork **concettuale** originale per la vetrina STRYKE
- vercel.json — impostazioni statiche per Vercel

## Aprire localmente

Per evitare restrizioni sui file locali, dal progetto:

\`\`\`bash
python -m http.server 8080
\`\`\`

Apri http://localhost:8080

Oppure puoi importare direttamente il repository in Vercel.

## Pubblicare con Vercel

1. Apri https://vercel.com/new.
2. Importa \`sono-andree/valcyint-website\` dal GitHub collegato.
3. Framework Preset: Other. Nessun comando build necessario (sito statico).
4. Pubblica e poi collega il dominio che possiedi in Settings > Domains.

## Attivare il download del launcher

Aggiorna \`config.js\` soltanto quando il file .exe è stato effettivamente pubblicato via HTTPS e testato:

\`\`\`js
window.VALCY_CONFIG = {
  launcherDownloadUrl: "https://downloads.TUO-DOMINIO.it/launcher/VALCY-Launcher-Setup.exe"
};
\`\`\`

Con URL mancante o non HTTPS il pulsante rimane disabilitato. Non inserire URL di esempio come se fossero attivi.

## Aggiornare la copertina di STRYKE

L'immagine corrente \`assets/stryke-art.svg\` è **una grafica concettuale**, non uno screenshot Unreal. Quando hai una vera key art o screenshot approvato, esportalo come \`assets/stryke-cover.webp\` e cambia la proprietà \`background-image\` della classe \`.game-art\` in \`styles.css\`, mantenendo il gradiente di leggibilità. È preferibile utilizzare artwork originale di STRYKE.

## Note sulla pubblicazione

STRYKE e VALCY Launcher sono indicati correttamente come **in sviluppo / in preparazione**. Non sono inventate date di lancio, prezzi, requisiti, recensioni, screenshot di gameplay o promesse di funzionalità già completate.

L'interfaccia è stata verificata a livello di struttura e collegamenti del repository, ma non è stata ancora eseguita una prova visiva completa su browser e dispositivi reali. 
