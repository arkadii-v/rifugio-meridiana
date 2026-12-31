# Guida: che cosa fare, tappa per tappa

Tieni aperto questo file mentre lavori. Qui trovi **come** si fa. In [piano.md](piano.md) segni **che cosa** hai già fatto.

| Tappa | Alla fine hai |
|---|---|
| 1 · Idea e repository | un repository pubblico, sul tuo PC |
| 2 · Documentazione | brief, spec, piano e la tua regola 8 |
| 3 · Requisito 1 | la prima pull request unita |
| 4 · Sito online | un link che si apre dal telefono |
| 5 · Requisiti 2 e 3 | altre due pull request |
| 6 · Controllo e README | una issue chiusa, un README completo |
| 7 · Presentazione | 5 minuti pronti |

**La regola più importante:** una cosa alla volta. Richiesta piccola → diff → browser → commit. Poi la richiesta dopo.

---

## Tappa 1 · Idea e repository

1. Scegli un'idea con **tre cose** che l'utente vede o fa. Niente login, pagamenti o dati personali.
2. **Nascondi la tua email.** Su github.com: la tua foto → **Settings** → **Emails** → attiva **Keep my email addresses private**. Fallo prima di creare il repository: il primo commit lo scrive GitHub, e la tua email diventa pubblica.
3. Sulla pagina del modello clicca **Use this template** → **Create a new repository**.
4. Nome: lettere minuscole e trattini, per esempio `rifugio-meridiana`. Scegli **Public**.
5. In VS Code: **Source Control** → **Clone Repository** → **Clone from GitHub**.
6. Nel terminale: `git config user.email`. Vedi un indirizzo che finisce con `noreply.github.com`? Se vedi la tua email, chiedi al docente.
7. In `docs/brief.md` scrivi il nome del progetto. Fai il commit `Inizio il progetto`, poi **Sync Changes**.

**Hai finito quando:** su github.com vedi il tuo commit.

> Il repository è pubblico: tutti possono leggere i file e la cronologia. Mai password, chiavi API, telefono o indirizzo.

## Tappa 2 · Documentazione

Qui scrivi tu. L'agente può solo farti domande.

1. `docs/brief.md`: che cosa, per chi, perché. Una o due frasi per punto.
2. `docs/spec.md`: i tre requisiti. Per ogni requisito scrivi **«Pronto quando»**: che cosa clicchi e che cosa vedi.
3. `AGENTS.md`: scrivi la tua regola 8.
4. `docs/piano.md`: dividi il requisito 1 in due o tre richieste piccole.
5. Fai leggere la spec a un compagno. Capisce tutto senza le tue spiegazioni?
6. Commit `Scrivo brief, spec e piano`, poi **Sync Changes**.

**Puoi chiedere all'agente:**

```text
Leggi docs/brief.md e docs/spec.md. Non modificare nessun file.
Fammi cinque domande sulle parti che non sono chiare.
```

**Hai finito quando:** il docente ha approvato la spec.

## Tappa 3 · Requisito 1

**Crea il ramo.** In basso a sinistra clicca `main` → **Create new branch…** → `requisito-1`.

**Per ogni richiesta del piano:**

1. Apri una chat nuova e scrivi la richiesta.
2. Leggi il diff. Va bene? **Keep**. Non va bene? **Undo**.
3. Browser: F5. Prova «Pronto quando». Premi F12 → **Console**: niente rosso.
4. Commit con un messaggio chiaro.

**Esempio di richiesta:**

```text
Leggi docs/spec.md. Fai solo la prima parte del requisito 1:
mostra i percorsi in un elenco, con nome, tempo e difficoltà.
I dati stanno in script.js. Non aggiungere ancora il filtro.
Alla fine spiegami in tre frasi che cosa hai cambiato.
```

**Unisci il lavoro:**

1. **Publish Branch**.
2. Su github.com: **Compare & pull request**. Completa l'elenco «Come controllo» → **Create pull request**.
3. Apri **Files changed** e leggi tutto una volta.
4. **Merge pull request** → **Confirm merge** → **Delete branch**.
5. In VS Code torna su `main` → **Sync Changes**.

**Hai finito quando:** su `main` il requisito 1 funziona.

## Tappa 4 · Sito online

1. Controllo di sicurezza: nei file non ci sono chiavi, password o dati personali.
2. Su github.com, nel tuo repository: **Settings** → **Pages**.
3. **Source**: *Deploy from a branch*. **Branch**: `main` e `/ (root)`. Clicca **Save**.
4. Aspetta uno o due minuti e ricarica la pagina: vedi il link del sito.
5. Apri il link dal telefono.
6. Scrivi il link nel README. Commit, poi **Sync Changes**.

**Hai finito quando:** il sito si apre dal telefono di un compagno.

> Funziona sul PC, ma online manca una foto? Controlla il nome del file: `Foto.JPG` e `foto.jpg` sono due nomi diversi.

## Tappa 5 · Requisiti 2 e 3

Ripeti la tappa 3 per ogni requisito, con un ramo nuovo: `requisito-2`, poi `requisito-3`.

Prima di ogni ramo: sei su `main`? Hai fatto **Sync Changes**?

**Hai finito quando:** hai tre pull request con lo stato **Merged** e il sito online è aggiornato.

## Tappa 6 · Controllo e README

1. Un compagno prova il tuo sito dal telefono e apre una issue: **Issues** → **New issue** → *Segnala un problema*.
2. Correggi in un ramo nuovo, per esempio `correzione-menu`.
3. Nella descrizione della pull request scrivi `Closes #1` (il numero della issue). Con il merge la issue si chiude da sola.
4. Completa il README: link, schermata, che cosa fa, come hai lavorato con l'AI, crediti.

**Hai finito quando:** la issue è chiusa e il README non ha più testo tra parentesi.

## Tappa 7 · Presentazione

1. Rileggi il diario e completa `docs/presentazione.md`.
2. Scegli un pezzo di codice breve e spiegalo con parole tue.
3. Prova con un compagno e un timer: massimo 5 minuti.

**Hai finito quando:** hai fatto una prova completa.

---

## Foto e icone

Prima il requisito funziona, poi cerchi la foto. Massimo 10 minuti di ricerca.

**Foto: [Unsplash](https://unsplash.com/it)** (gratis)

1. Cerca in inglese: trovi più foto. Per esempio `dolomites hut`.
2. Lascia stare le foto con il segno **Unsplash+**: sono a pagamento.
3. Apri la foto e scaricala. Copia il link della pagina e il nome dell'autore.
4. Apri [Squoosh](https://squoosh.app): formato WebP, circa 300 KB. Larghezza massima 1920 pixel per una foto a tutto schermo, 1000 per le altre.
5. Salva in `img/` con un nome semplice: `rifugio-neve.webp`.
6. Aggiungi una riga nei «Crediti» del README, nello stesso commit della foto.

La [licenza di Unsplash](https://unsplash.com/it/licenza) permette l'uso gratuito. Il nome dell'autore non è obbligatorio, ma in questo progetto lo scriviamo sempre.

**Scegli foto che stanno bene insieme:** stesso luogo, luce simile, colori simili. Una foto grande e bella è meglio di otto foto qualunque.

**Icone:** [Lucide](https://lucide.dev) o [Material Symbols](https://fonts.google.com/icons), in formato SVG. Se usi [Flaticon](https://www.flaticon.com), il link all'autore è obbligatorio.

**Caratteri (facoltativo):** su [Google Fonts](https://fonts.google.com) scegli un carattere e scaricalo. Metti il file nella cartella `font/`, poi chiedi all'agente di usarlo con `@font-face`. Uno o due caratteri bastano. Anche il carattere va nei «Crediti».

**Puoi chiedere all'agente:**

```text
In index.html metti l'immagine img/rifugio-neve.webp in alto, a tutta larghezza.
Testo alternativo: "Un rifugio nella neve davanti alle montagne".
Sul telefono deve stare nello schermo. Non cambiare altro.
```

## Se qualcosa non va

| Problema | Che cosa fai |
|---|---|
| L'agente ha cambiato troppo | **Undo**, poi una richiesta più piccola |
| Hai già cliccato **Keep**, ma non hai fatto il commit | **Source Control** → **Discard Changes** (perdi tutto dopo l'ultimo commit) |
| Pagina bianca o pulsante fermo | F12 → **Console**, copia il testo rosso nella chat |
| Non vedi le modifiche nel browser | Hai salvato? Premi Ctrl + F5 |
| Su `main` manca il tuo lavoro | Hai fatto il merge? Poi **Sync Changes** |
| Il modello non risponde più | Cambia modello, oppure lavora con un compagno |
| Sei fermo da 10 minuti | Chiedi a un compagno, poi al docente |

**Segnala bene un errore all'agente:**

```text
Ho fatto: clicco «Facile».
Mi aspettavo: solo i percorsi facili.
Invece: l'elenco è vuoto.
Errore nella Console: (copia qui il testo rosso)
Trova la causa e spiegala prima di cambiare il codice.
```
