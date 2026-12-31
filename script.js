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
    <button type="button" class="cartello" data-id="${p.id}" aria-pressed="${giornata.includes(p.id)}">
      <span class="numero">${p.numero}</span>
      <span class="meta">${p.nome}<small>${p.livello}, ${p.salita} m</small></span>
      <span class="tempo">${durata(p.minuti)}</span>
      <span class="azione">${giornata.includes(p.id) ? 'Togli' : 'Aggiungi'}</span>
    </button>`).join('');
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

// ---------- Requisito 2: la giornata ----------
const PAUSA = 30; // minuti di pausa dopo ogni percorso
const TRAMONTO = 19 * 60 + 30;
let giornata = leggiGiornata(); // gli id dei percorsi scelti, in ordine

// Legge la giornata salvata nel browser. Se manca o è rovinata, parte vuota
function leggiGiornata() {
  try {
    const salvata = JSON.parse(localStorage.getItem('giornata')) || [];
    return salvata.filter((id) => percorsi.some((p) => p.id === id));
  } catch (errore) {
    console.warn('Giornata salvata non leggibile: parto da una giornata vuota.');
    return [];
  }
}

// Trasforma 495 minuti in «8:15». Dopo mezzanotte riparte da 0
function orologio(minuti) {
  return `${Math.floor(minuti / 60) % 24}:${String(minuti % 60).padStart(2, '0')}`;
}

function mostraGiornata() {
  const partenza = Number(trova('partenza').value);
  let ora = partenza;

  // Ogni percorso comincia quando finisce la pausa di quello prima
  const righe = giornata.map((id) => {
    const p = percorsi.find((x) => x.id === id);
    const inizio = ora;
    const fine = inizio + p.minuti;
    ora = fine + PAUSA;
    return `
      <li>
        <span class="orario">${orologio(inizio)}–${orologio(fine)}</span>
        <b>${p.nome}</b>
        <span class="binario"><span class="barra" style="--inizio: ${inizio}; --minuti: ${p.minuti}"></span></span>
        <button type="button" data-id="${id}" aria-label="Togli ${p.nome}">Togli</button>
      </li>`;
  });

  const rientro = ora - PAUSA;
  trova('partenza-ora').textContent = orologio(partenza);
  trova('programma').innerHTML = righe.join('');

  if (giornata.length === 0) {
    trova('giornata-titolo').textContent = 'La tua giornata è ancora libera';
    trova('giornata-nota').textContent = 'Clicca un cartello qui sopra: il percorso appare in questa linea del giorno.';
  } else if (rientro > TRAMONTO) {
    trova('giornata-titolo').textContent = `Torni alle ${orologio(rientro)}, con il buio`;
    trova('giornata-nota').textContent = 'A settembre il sole tramonta alle 19:30. Parti prima, oppure togli un percorso.';
  } else {
    trova('giornata-titolo').textContent = `Parti alle ${orologio(partenza)}, torni alle ${orologio(rientro)}`;
    trova('giornata-nota').textContent = 'Tra un percorso e l’altro ci sono 30 minuti di pausa. Il sole sulla linea segna il tramonto.';
  }
}

// Aggiunge un percorso, oppure lo toglie se c'è già
function cambia(id) {
  if (giornata.includes(id)) giornata = giornata.filter((x) => x !== id);
  else giornata.push(id);
  try {
    localStorage.setItem('giornata', JSON.stringify(giornata));
  } catch (errore) {
    console.warn('Il browser non permette di salvare la giornata.');
  }
  mostraPercorsi();
  mostraGiornata();
}

trova('cartelli').addEventListener('click', (evento) => {
  const cartello = evento.target.closest('[data-id]');
  if (!cartello) return;
  cambia(cartello.dataset.id);
  // La lista è nuova: riporta il fuoco sullo stesso cartello, per chi usa la tastiera
  document.querySelector(`#cartelli [data-id="${cartello.dataset.id}"]`).focus();
});

trova('programma').addEventListener('click', (evento) => {
  if (evento.target.dataset.id) cambia(evento.target.dataset.id);
});

trova('partenza').addEventListener('input', mostraGiornata);

mostraPercorsi();
mostraGiornata();

// ---------- Requisito 3: il meteo vero ----------
// Open-Meteo è gratuito e non chiede una chiave. Il punto è vicino alle Tre Cime.
const METEO = 'https://api.open-meteo.com/v1/forecast?latitude=46.62&longitude=12.30&elevation=2380'
  + '&current=temperature_2m,weather_code,is_day,wind_speed_10m'
  + '&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=Europe%2FRome&forecast_days=2';

const viste = document.querySelectorAll('#vista img');
const pulsantiTempo = document.querySelectorAll('#tempi button');
pulsantiTempo.forEach((p, i) => p.addEventListener('click', () => mostraFoto(i, viste, pulsantiTempo)));

// Il servizio manda un codice: qui diventa una parola e il numero di una vista
function leggiCodice(codice) {
  if (codice <= 1) return { parola: 'cielo sereno', vista: 0 };
  if (codice <= 3) return { parola: 'nuvole', vista: 1 };
  if (codice <= 48) return { parola: 'nebbia', vista: 1 };
  if ((codice >= 71 && codice <= 77) || codice === 85 || codice === 86) return { parola: 'neve', vista: 2 };
  if (codice >= 95) return { parola: 'temporale', vista: 1 };
  return { parola: 'pioggia', vista: 1 };
}

// Trasforma -4.2 in «−4°»
function gradi(numero) {
  return String(Math.round(numero)).replace('-', '−') + '°';
}

async function mostraMeteo() {
  try {
    const risposta = await fetch(METEO);
    if (!risposta.ok) throw new Error('Il servizio ha risposto ' + risposta.status);
    const dati = await risposta.json();
    const ora = leggiCodice(dati.current.weather_code);
    const domani = leggiCodice(dati.daily.weather_code[1]);

    trova('gradi').textContent = gradi(dati.current.temperature_2m);
    trova('meteo-adesso').textContent = `A 2.380 metri: ${ora.parola}, vento a ${Math.round(dati.current.wind_speed_10m)} km/h.`;
    trova('meteo-domani').textContent = `Domani: ${domani.parola}, da ${gradi(dati.daily.temperature_2m_min[1])} a ${gradi(dati.daily.temperature_2m_max[1])}.`;
    mostraFoto(dati.current.is_day ? ora.vista : 3, viste, pulsantiTempo);
  } catch (errore) {
    trova('meteo-adesso').textContent = 'Il meteo non risponde. Controlla la connessione e ricarica la pagina.';
  }
}

mostraFoto(0, viste, pulsantiTempo);
mostraMeteo();
