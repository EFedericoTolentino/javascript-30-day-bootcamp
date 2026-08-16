const pedirBtn = document.querySelector("#pedirBtn");
const detenerBtn = document.querySelector("#detenerBtn");
const nuevoBtn = document.querySelector("#nuevoBtn");
const cartasJugador = document.querySelector("#jugador-cartas");
const cartaComputadora = document.querySelector("#computadora-cartas");
const puntosJugador = document.querySelector("#puntosJugador");
const puntosComputadora = document.querySelector("#puntosComputadora");
let deck = [];
let especiales = ["A", "J", "Q", "K"];
let simbolos = ["H", "C", "S", "D"];
let puntajeJugador = 0;
let puntajeComputadora = 0;
for (let i = 2; i < 11; i++) {
  for (const simbolo of simbolos) {
    deck.push(i + simbolo);
  }
}

for (const especial of especiales) {
  for (const simbolo of simbolos) {
    deck.push(especial + simbolo);
  }
}
deck = _.shuffle(deck);
const nuevoJuego = () => {
  deck = _.shuffle(deck);
  cartasJugador.innerHTML = "";
  cartaComputadora.innerHTML = "";
  puntajeComputadora = 0;
  puntajeJugador = 0;
  puntosJugador.textContent = puntajeJugador;
  puntosComputadora.textContent = puntajeComputadora;
  pedirBtn.disabled = false;
};
const pedirCarta = () => {
  let turno = "jugador";
  let carta = deck.pop();
  puntajeJugador += valorCarta(carta);
  puntosJugador.textContent = puntajeJugador;
  console.log(puntajeJugador);
  if (puntajeJugador > 21) {
    renderCarta(carta, turno);
    carta = deck.pop();
    puntajeComputadora += valorCarta(carta);
    puntosComputadora.textContent = puntajeComputadora;
    turno = "computadora";
    turnoComputadora(carta, turno);
    pedirBtn.disabled = true;
    return;
  } else if (puntajeJugador === 21) {
    renderCarta(carta, turno);
    carta = deck.pop();
    puntajeComputadora += valorCarta(carta);
    puntosComputadora.textContent = puntajeComputadora;
    turno = "computadora";
    turnoComputadora(carta, turno);
    pedirBtn.disabled = true;
    alert("tenes 21");
  } else {
    renderCarta(carta, turno);
  }
};
const renderCarta = (carta, turno) => {
  const img = document.createElement("img");
  img.src = `./assets/cartas/${carta}.png`;
  img.classList.add("carta");
  if (turno === "jugador") {
    cartasJugador.append(img);
  } else {
    cartaComputadora.append(img);
  }
};
const turnoComputadora = (carta, turno) => {
  //   renderCarta(carta, turno);
  console.log(puntajeJugador);
  console.log(puntajeComputadora);
  if (puntajeJugador > 21) return console.log("Perdiste");
  while (puntajeComputadora <= 21 && puntajeComputadora <= puntajeJugador) {
    carta = deck.pop();
    puntajeComputadora += valorCarta(carta);
    puntosComputadora.textContent = puntajeComputadora;
    turno = "computadora";
    renderCarta(carta, turno);
  }
  if (puntajeComputadora > 21) return console.log("ganaste");
};
const valorCarta = (carta) => {
  let valor = carta.substring(0, carta.length - 1);
  if (isNaN(valor)) {
    if (valor === "A") {
      valor = 11;
    } else {
      valor = 10;
    }
  } else {
    valor = valor * 1;
  }
  console.log(valor);
  return valor;
};

nuevoBtn.addEventListener("click", nuevoJuego);
pedirBtn.addEventListener("click", pedirCarta);
detenerBtn.addEventListener("click", () => {
  let carta = deck.pop();
  let turno = "computadora";
  turnoComputadora(carta, turno);
});
