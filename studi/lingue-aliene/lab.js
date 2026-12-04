import { forms, materials, rate, render } from "./synthesis.js";
import { drawSpectrum } from "./spectrum.js";

const materialHints = {
  urto: "Un contatto breve lascia una coda minerale.",
  ancia: "Una lamella vibra finché resta in pressione.",
  attrito: "Denti a contatto trasformano uno sfregamento in tono.",
  camera: "Una spinta mette in risonanza una cavità.",
  getto: "Un filo d’aria piega una frequenza continua.",
  circuito: "Un oscillatore mantiene rapporti di frequenza precisi.",
  fruscio: "Il colore di un soffio cambia al muoversi del filtro.",
};
const formHints = {
  durata: "Le durate e le pause delimitano i gruppi.",
  coda: "Un doppio attacco ritorna dopo una pausa lunga.",
  profilo: "L’orecchio segue un arco e una discesa.",
  spettro: "Fra due coppie successive una banda resta ferma.",
  doppia: "Due linee si piegano e respirano in tempi diversi.",
  scambio: "La risposta riprende un frammento della chiamata.",
  coro: "Cinque attacchi dispersi convergono e si separano.",
};

const el = (id) => document.getElementById(id);
const material = el("material"),
  form = el("form");
const play = el("play"),
  next = el("next"),
  reset = el("reset");
const needle = document.querySelector(".needle");
for (const [select, entries] of [
  [material, materials],
  [form, forms],
]) {
  for (const [key, name] of Object.entries(entries))
    select.add(new Option(name, key));
}
material.value = "attrito";
form.value = "profilo";
let variant = 0,
  samples,
  context,
  active,
  animation,
  generation = 0;
const formatted = new Intl.NumberFormat("it", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function idle() {
  cancelAnimationFrame(animation);
  needle.hidden = true;
  play.textContent = "Ascolta";
  el("status").textContent = "";
}

function stop() {
  generation++;
  if (active) {
    const { source, gain } = active;
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
    };
    const now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.014);
    source.stop(now + 0.015);
    active = null;
  }
  idle();
}

function prepare() {
  stop();
  samples = render(material.value, form.value, variant);
  drawSpectrum(el("spectrum"), samples, rate);
  el("material-tip").textContent = materialHints[material.value];
  el("form-tip").textContent = formHints[form.value];
  el("take").textContent = "Variante " + (variant + 1);
  reset.disabled = variant === 0;
  el("end").textContent = formatted.format(samples.length / rate) + " s";
}

const performances = document.querySelectorAll("#scambi audio");
function pausePerformances(except) {
  for (const clip of performances) {
    if (clip !== except && !clip.paused) clip.pause();
  }
}
for (const clip of performances) {
  clip.addEventListener("play", () => {
    if (clip.paused) return;
    stop();
    pausePerformances(clip);
  });
}

async function listen() {
  pausePerformances();
  stop();
  const ticket = generation;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") await context.resume();
    if (ticket !== generation) return;
    const buffer = context.createBuffer(1, samples.length, rate);
    buffer.copyToChannel(samples, 0);
    const source = context.createBufferSource(),
      gain = context.createGain();
    source.buffer = buffer;
    source.connect(gain).connect(context.destination);
    gain.gain.value = 0.82;
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (active?.source === source) {
        active = null;
        idle();
      }
    };
    active = { source, gain };
    const start = context.currentTime;
    source.start(start);
    play.textContent = "Ferma";
    el("status").textContent = "In ascolto";
    needle.hidden = false;
    function frame() {
      const fraction = Math.min(
        1,
        Math.max(0, (context.currentTime - start) / buffer.duration),
      );
      needle.style.left = 100 * fraction + "%";
      if (fraction < 1) animation = requestAnimationFrame(frame);
    }
    frame();
  } catch {
    stop();
    el("status").textContent = "Audio non disponibile in questo browser.";
  }
}

play.addEventListener("click", () => (active ? stop() : listen()));
for (const select of [material, form]) {
  select.addEventListener("change", () => {
    const playing = Boolean(active);
    prepare();
    if (playing) listen();
  });
}
next.addEventListener("click", () => {
  variant++;
  prepare();
  listen();
});
reset.addEventListener("click", () => {
  variant = 0;
  prepare();
  listen();
});
for (const button of document.querySelectorAll(".example")) {
  button.addEventListener("click", () => {
    material.value = button.dataset.material;
    form.value = button.dataset.form;
    variant = 0;
    prepare();
    listen();
    el("ascolto").scrollIntoView({ block: "nearest" });
    play.focus({ preventScroll: true });
  });
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stop();
    pausePerformances();
  }
});
prepare();
