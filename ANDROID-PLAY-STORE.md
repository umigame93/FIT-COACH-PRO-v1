# FIT COACH PRO — Android

## Identità dell'app
- Nome: FIT COACH PRO
- Application ID: `it.umigame93.fitcoachpro`
- Packaging: Capacitor 8
- Sorgente UI: app web esistente, copiata in `www/` durante la build
- Target di pubblicazione: Android 16 / API 36

## Build automatica
Il workflow GitHub Actions `Android build` genera:
- APK debug per installazione e test su un dispositivo Android.
- Android App Bundle release (`.aab`) come artefatto preliminare.

Gli artefatti sono disponibili nella sezione Actions della repository per 14 giorni.

## Firma e pubblicazione
Il bundle release prodotto dal workflow non è ancora firmato per la distribuzione. Prima della pubblicazione su Google Play occorre configurare una chiave di firma privata e conservarla in GitHub Actions Secrets, senza inserirla mai nel repository. Occorrono inoltre privacy policy pubblica, scheda Play Store, classificazione contenuti, dichiarazioni sulla raccolta dati e test richiesti da Play Console.

## Dati e compatibilità
La versione attuale continua a utilizzare l'archiviazione locale del browser/WebView. Non è prevista sincronizzazione cloud o account utente. Prima di disinstallare o cambiare dispositivo, esportare un backup dall'app se disponibile: i dati locali del browser non vengono trasferiti automaticamente da una PWA alla nuova installazione Android.

## Note
Il wrapper Android è il primo passaggio tecnico. Prima di una pubblicazione pubblica vanno completati test reali, firma, privacy e controlli di conformità Google Play. La presenza di un contenitore nativo non garantisce da sola l'accettazione dell'app nello store.
