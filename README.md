# VALCY Interactive — Website V4

Sito statico ufficiale del brand **VALCY Interactive** con direzione visiva **game-first**, ispirata ai pattern editoriali di siti gaming come Epic Games Store e Rockstar Games, ma con codice e identità originali.

## Cosa include

- Header scuro con VALCY, link diretti e accesso alla sezione launcher.
- Hero cinematografica a schermo intero con **carousel** STRYKE / Launcher / Studio (autoplay, navigazione manuale, stop su hover/focus e rispetto delle preferenze reduced-motion).
- Vetrina STRYKE con artwork originale e stato **in sviluppo**.
- Schede dedicate a progetti, sviluppo e software, senza date/recensioni/funzionalità inventate.
- Sezione VALCY Launcher con anteprima illustrativa e download configurabile.
- Sezione studio e footer.
- Versione responsive da desktop a smartphone.

## File

- \`index.html\`: contenuti, semantica, collegamenti
- \`styles.css\`: tutto il design responsive
- \`site.js\`: slider, navigazione mobile, progress bar e download
- \`config.js\`: URL .exe installabile, inizialmente disabilitato
- \`assets/stryke-art.svg\`: artwork concettuale per STRYKE, **non** screenshot del gameplay
- \`assets/stryke-mark.svg\`: icona originale STRYKE
- \`assets/valcy-mark.svg\`: marchio originale VALCY
- \`vercel.json\`: configurazione base di deployment

## Prova locale senza Python

Hai Node.js? Apri PowerShell nella cartella del repository:

\`\`\`powershell
npx --yes serve .
\`\`\`

Apri l'indirizzo localhost mostrato dal comando.

## Pubblicazione su Vercel

1. Apri https://vercel.com/new.
2. Importa \`sono-andree/valcyint-website\` dal tuo GitHub (il repo è privato).
3. Framework Preset **Other**, Root Directory \`./\`, build command vuoto.
4. Avvia il deploy. Se il sito è già collegato a Vercel, verifica che sia avvenuto il redeploy del ramo \`main\`.

## Attiva il download

Pubblica e testa il vero installer VALCY Launcher su un hosting HTTPS, poi imposta in \`config.js\`:

\`\`\`js
window.VALCY_CONFIG = {
  launcherDownloadUrl: 'https://downloads.DOMINIO-REALE.it/launcher/VALCY-Launcher-Setup.exe'
};
\`\`\`

Non inserire l'URL di esempio senza avere il file: altrimenti il pulsante rimane volutamente inattivo.

## Asset game

Prima del lancio sostituisci \`assets/stryke-art.svg\` con key art ufficiale di qualità o screenshot reali catturati da Unreal Engine. L'artwork corrente è una composizione vettoriale originale di **placeholder**, non un'immagine del gioco. Non ripubblicare immagini di titoli Rockstar/Epic come se fossero tue.

## Stato

Progetto statico caricato su GitHub e struttura/collegamenti verificati. Non abbiamo ancora confermato il rendering reale su browser o un installer pubblico. Non c'è backend, account o store/e-commerce.
