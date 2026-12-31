// ---------- Dati ----------
// Il tempo di ogni percorso è in minuti, andata e ritorno.
const percorsi = [
  { id: 'lago', numero: 9, nome: 'Lago dell’Ora Nona', livello: 'facile', minuti: 75, salita: 120 },
  { id: 'prato', numero: 10, nome: 'Prato delle Marmotte', livello: 'facile', minuti: 50, salita: 80 },
  { id: 'forcella', numero: 11, nome: 'Forcella Undici', livello: 'medio', minuti: 160, salita: 430 },
  { id: 'terrazza', numero: 12, nome: 'Terrazza Mezzogiorno', livello: 'medio', minuti: 190, salita: 520 },
  { id: 'cresta', numero: 13, nome: 'Cresta dell’Una', livello: 'difficile', minuti: 330, salita: 780 },
];

const ore = [
  { titolo: 'Colazione, poi si parte', frase: 'Il sole arriva prima sulle cime, poi sul prato. L’aria è fredda: porta una giacca.' },
  { titolo: 'La roccia diventa arancione', frase: 'Si chiama enrosadira. Dura pochi minuti: la cena può aspettare.' },
  { titolo: 'La luce va via piano', frase: 'È l’ora giusta per aprire la carta e preparare la giornata di domani.' },
  { titolo: 'Fuori ci sono solo le stelle', frase: 'Esci cinque minuti a guardare la Via Lattea. Poi dormi.' },
];

// ---------- Aiutanti ----------
// Trova un elemento della pagina dal suo id
function trova(id) {
  return document.getElementById(id);
}

// Mostra la foto numero n di un gruppo e segna il pulsante numero n
function mostraFoto(n, foto, pulsanti) {
  foto.forEach((f, i) => f.classList.toggle('visibile', i === n));
  pulsanti.forEach((p, i) => p.setAttribute('aria-pressed', i === n));
}

// Trasforma 75 in «1 h 15»
function durata(minuti) {
  const resto = String(minuti % 60).padStart(2, '0');
  return `${Math.floor(minuti / 60)} h ${resto}`;
}

// ---------- Le ore in alto ----------
const fotoOre = document.querySelectorAll('#ore-foto img');
const pulsantiOre = document.querySelectorAll('#ore button');

function scegliOra(n) {
  mostraFoto(n, fotoOre, pulsantiOre);
  trova('ore').style.setProperty('--ora', n); // sposta il sole
  trova('ora-titolo').textContent = ore[n].titolo;
  trova('ora-frase').textContent = ore[n].frase;
}

pulsantiOre.forEach((p, i) => p.addEventListener('click', () => scegliOra(i)));

// All'inizio la pagina usa l'ora del tuo computer
const adesso = new Date().getHours();
if (adesso >= 6 && adesso < 18) scegliOra(0);
else if (adesso >= 18 && adesso < 20) scegliOra(1);
else if (adesso >= 20 && adesso < 22) scegliOra(2);
else scegliOra(3);

// ---------- Requisito 1: percorsi ----------
let livello = 'tutti';

function mostraPercorsi() {
  const scelti = percorsi.filter((p) => livello === 'tutti' || p.livello === livello);
  trova('cartelli').innerHTML = scelti.map((p) => `
    <div class="cartello">
      <span class="numero">${p.numero}</span>
      <span class="meta">${p.nome}<small>${p.livello}, ${p.salita} m</small></span>
      <span class="tempo">${durata(p.minuti)}</span>
    </div>`).join('');
}

// Clic su un filtro: segna il pulsante e aggiorna i cartelli
const filtri = document.querySelectorAll('#filtri button');
filtri.forEach((pulsante) => {
  pulsante.addEventListener('click', () => {
    livello = pulsante.dataset.livello;
    filtri.forEach((f) => f.setAttribute('aria-pressed', f === pulsante));
    mostraPercorsi();
  });
});

mostraPercorsi();
