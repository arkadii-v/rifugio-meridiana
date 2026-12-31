# Spec: che cosa deve fare il sito

(Tappa 2. Scrivi al posto delle parentesi. L'esempio è il sito di un rifugio di montagna.)

## I tre requisiti

Ogni requisito è una cosa che l'utente vede o fa. Si prova nel browser in 10 secondi.

### Requisito 1

(La pagina mostra i percorsi con nome, tempo e difficoltà, e un filtro per difficoltà.)

**Pronto quando:** (clicco «Facile» e vedo solo i percorsi facili.)

### Requisito 2

(Aggiungo un percorso alla mia giornata e vedo il tempo totale.)

**Pronto quando:** (aggiungo due percorsi da 1 ora e da 2 ore: il totale è 3 ore.)

### Requisito 3

(Vedo il meteo di adesso al rifugio.)

**Pronto quando:** (apro la pagina e leggo temperatura e vento; senza Internet leggo un messaggio chiaro.)

## Dati

Quali informazioni servono? Sono scritte nel codice, non in un database.

- (Per ogni percorso: nome, tempo, difficoltà, salita in metri, una frase.)

## Casi limite

Che cosa succede in una situazione strana?

- (La giornata è vuota: la pagina mostra un messaggio, non un errore.)
- (Aggiungo due volte lo stesso percorso: resta uno solo.)

## Non incluso

Che cosa il sito non fa. Così il progetto resta piccolo.

- (Nessun pagamento, nessun login, nessun dato personale.)

## Controllo

- [ ] Ogni requisito si vede o si prova nel browser
- [ ] Una cosa sola per requisito
- [ ] Niente login, database o chiavi API
- [ ] Letto da un compagno
- [ ] Approvato dal docente
