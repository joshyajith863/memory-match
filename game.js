"use strict";
const EMOJI = ["🍎", "🚀", "🎸", "🐙", "🌵", "⚽", "🍩", "🦊"];
const $ = id => document.getElementById(id);
let first = null, lock = false, moves = 0, pairs = 0, start = 0, tick = null;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const seconds = () => (start ? Math.floor((Date.now() - start) / 1000) : 0);

function updateHud() {
  $("moves").textContent = moves;
  $("pairs").textContent = `${pairs}/${EMOJI.length}`;
  $("time").textContent = `${seconds()}s`;
  $("best").textContent = localStorage.getItem("memory-best") || "-";
}

function newGame() {
  clearInterval(tick);
  first = null; lock = false; moves = pairs = 0; start = 0;
  $("msg").textContent = "";
  $("board").replaceChildren(...shuffle([...EMOJI, ...EMOJI]).map(e => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.emoji = e;
    card.setAttribute("aria-label", "Hidden card");
    card.onclick = () => flip(card);
    return card;
  }));
  updateHud();
}

function show(card, up) {
  card.classList.toggle("up", up);
  card.textContent = up ? card.dataset.emoji : "";
  card.setAttribute("aria-label", up ? card.dataset.emoji : "Hidden card");
}

function flip(card) {
  if (lock || card.classList.contains("up")) return;
  if (!start) { start = Date.now(); tick = setInterval(updateHud, 250); }
  show(card, true);
  if (!first) { first = card; return; }
  moves++;
  if (first.dataset.emoji === card.dataset.emoji) {
    first.classList.add("done"); card.classList.add("done");
    first = null;
    if (++pairs === EMOJI.length) win();
  } else {
    lock = true;
    const a = first; first = null;
    setTimeout(() => { show(a, false); show(card, false); lock = false; }, 700);
  }
  updateHud();
}

function win() {
  clearInterval(tick);
  const best = Number(localStorage.getItem("memory-best")) || Infinity;
  if (moves < best) localStorage.setItem("memory-best", moves);
  $("msg").textContent = `You found every pair in ${moves} moves and ${seconds()}s!${moves < best ? " New best!" : ""}`;
}

$("restart").onclick = newGame;
newGame();
