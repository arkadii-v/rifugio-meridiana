# Spec: che cosa deve fare il sito

## I tre requisiti

Ogni requisito è una cosa che l'utente vede o fa. Si prova nel browser in 10 secondi.

### Requisito 1

La pagina mostra cinque percorsi con nome, difficoltà, salita e tempo. Un filtro sceglie la difficoltà.

**Pronto quando:** clicco «Facile» e vedo due cartelli; clicco «Tutti» e ne vedo di nuovo cinque.

### Requisito 2

Aggiungo i percorsi alla mia giornata e scelgo l'ora di partenza. La pagina calcola a che ora torno e mi avvisa se è già buio. La giornata resta dopo il ricaricamento.

**Pronto quando:** aggiungo «Lago dell'Ora Nona» e «Terrazza Mezzogiorno», partenza alle 8:00: leggo «torni alle 12:55». Ricarico la pagina: i due percorsi ci sono ancora.

### Requisito 3

Vedo il meteo vero di adesso a 2.380 metri e quello di domani. La finestra mostra una vista che corrisponde al tempo.

**Pronto quando:** apro la pagina e leggo temperatura, vento e cielo. Senza Internet leggo «Il meteo non risponde» e il resto della pagina funziona.

## Dati

- I percorsi sono scritti in `script.js`: id, numero, nome, livello, minuti, metri di salita.
- La giornata è un elenco di id, salvato solo nel browser (`localStorage`).
- Il meteo arriva da Open-Meteo: gratuito per siti non commerciali, senza chiave API. Il link a Open-Meteo vicino ai dati è obbligatorio.

## Casi limite

- La giornata è vuota: la pagina spiega che cosa fare.
- Il ritorno è dopo il tramonto (19:30): la pagina lo dice nel titolo.
- Tutti i percorsi insieme: le barre non escono dalla linea del giorno.
- La giornata salvata è rovinata: il sito parte da una giornata vuota.
- Il servizio meteo non risponde: un messaggio, nessun errore a schermo.

## Non incluso

- Nessuna prenotazione, nessuna vendita, nessun pagamento.
- Nessun login, nessun modulo, nessun dato personale.
- Nessuna mappa: i percorsi sono inventati e la pagina lo dice.
- Nessuna libreria esterna.

## Controllo

- [x] Ogni requisito si vede o si prova nel browser
- [x] Una cosa sola per requisito
- [x] Niente login, database o chiavi API
- [ ] Letto da un compagno
- [ ] Approvato dal docente
