# VALCY Interactive — sito ufficiale

Sito statico HTML/CSS/JavaScript, pubblicato da GitHub su Vercel.

## Grafica aggiornata

- `assets/stryke-official.webp`: key art promozionale STRYKE Alpha V1, stile semi-realistico con **Y rossa**. È una grafica promozionale, **non uno screenshot di Unreal Engine**.
- `assets/launcher-logo.svg`: logo esatto importato dal repository `VALCY-Launcher/src/assets/launcher-logo.svg`.
- `assets/valcy-wordmark.png` e `assets/valcy-symbol.png`: ritagli ottimizzati con trasparenza dal logo VALCY Interactive fornito tra gli asset di progetto.
- Rimosso l'artwork vettoriale provvisorio STRYKE da tutte le sezioni, inclusi hero, scheda gioco, news, miniature e preview del launcher.
- Rimosse le enormi scritte STRYKE sovrapposte alle immagini: il titolo STRYKE è già incorporato nell'artwork ed è mantenuto come titolo accessibile per gli screen reader.

## Sviluppo locale

```powershell
npx --yes serve .
```

## Vercel

Importa `sono-andree/valcyint-website`. Framework **Other**, Root Directory `./`, build command vuoto. Le push su `main` avviano il deploy quando il progetto è collegato a Git.

## Download launcher

Il pulsante di download esistente legge `window.VALCY_CONFIG.launcherDownloadUrl` da `config.js`. Questa modifica grafica **non altera** il sistema di download. Pubblica un URL HTTPS reale del setup per attivarlo.

## Nota

Le immagini promozionali AI non devono essere presentate come screenshot autentici del gioco. Utilizza screenshot esportati da Unreal per materiale gameplay.
