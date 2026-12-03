# VALCY Interactive — sito ufficiale

Sito statico responsive con look dark premium, sezioni STRYKE, studio, VALCY Launcher, aggiornamenti e animazioni leggere.

## Anteprima

Apri `index.html` in un browser. Tutto il CSS e il JavaScript dell'interfaccia sono integrati nel file HTML; `favicon.svg` è l'icona e `config.js` ospita la configurazione.

## Pubblicazione su Vercel

1. Vai su [Vercel](https://vercel.com/new).
2. Importa `sono-andree/valcyint-website` dal tuo GitHub (il repository è privato).
3. Framework Preset: **Other**.
4. Root Directory: `./`; Build Command: **vuoto**; Output Directory: **vuoto / root**.
5. Clicca Deploy; Vercel assegnerà un URL di anteprima.
6. Collega un dominio che possiedi in Project Settings > Domains.

## Attivare il pulsante Scarica Launcher

Dopo aver compilato e testato l'installer di VALCY Launcher, caricalo su un tuo hosting HTTPS (ad es. Cloudflare R2 con dominio custom) e modifica `config.js`:

```js
window.VALCY_CONFIG = {
  launcherDownloadUrl: "https://downloads.tuodominio.it/launcher/VALCY-Launcher-Setup.exe"
};
```

Finché il valore è vuoto, il sito mantiene il download disabilitato, così non rimanda a un file inesistente.

## Note

STRYKE è indicato come **in sviluppo**; nessuna uscita o disponibilità pubblica è dichiarata. Le immagini del precedente prototipo locale non sono incluse in questa versione autosufficiente del repository: la hero del gioco è realizzata con effetti grafici CSS, senza dipendenze esterne per i media.
