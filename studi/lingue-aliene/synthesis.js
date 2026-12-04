// Listening bench. The same score can be excited by any of the seven sources.
const TAU = 2 * Math.PI;
export const rate = 32000;
export const materials = {
  urto: "Impulso secco",
  ancia: "Lamella risonante",
  attrito: "Attrito stridulato",
  camera: "Membrana e cavità",
  getto: "Fischio di getto",
  circuito: "Tono elettronico",
  fruscio: "Rumore filtrato",
};
export const forms = {
  durata: "Codice di durate",
  coda: "Gruppo di impulsi",
  profilo: "Profilo melodico",
  spettro: "Coppie di bande",
  doppia: "Due linee indipendenti",
  scambio: "Chiamata e risposta",
  coro: "Sincronia collettiva",
};

function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function score(form, variation = 0) {
  const next = random(0xb7e15163 ^ Math.imul(variation + 1, 2654435761));
  const events = [];
  function note(start, length, pitches, gain = 1) {
    events.push({ start, length, pitches, gain });
  }
  const clock = 0.93 + 0.14 * next();
  if (form === "durata") {
    // Letters are deliberately not assigned. Only the durational contrast is fixed.
    let at = 0;
    const groups = [[1, 3], next() < 0.5 ? [1, 1, 3] : [3, 1, 1], [3, 1]];
    for (const group of groups) {
      for (const units of group) {
        note(at, units * 0.109, [1, 1]);
        at += (units + 1) * 0.109;
      }
      at += 0.18;
    }
  } else if (form === "coda") {
    // An initial doublet and the long gap survive a local stretch and an ornament.
    const spacing = 0.085 + 0.018 * next();
    for (const onset of [0, spacing, 0.37, 0.53, 0.72])
      note(onset, 0.049, [1, 1]);
    const second = 1.12 + 0.14 * next();
    const stretch = 0.82 + 0.26 * next();
    for (const onset of [0, spacing, 0.37, 0.53, 0.72])
      note(second + stretch * onset, 0.05, [1, 1]);
    if (next() < 0.58) note(second + stretch * 0.72 + 0.1, 0.032, [1, 1], 0.6);
  } else if (form === "profilo") {
    const crest = 1.35 + 0.36 * next();
    note(0, 0.76 + 0.13 * next(), [0.91, 1.03, crest, 1.09]);
    note(1.02, 0.27, [1.12, 1.21, 1.17], 0.78);
    note(1.44, 0.75, [1.16, 1.14, 0.88 + 0.08 * next(), 0.81]);
  } else if (form === "spettro") {
    // Every token is a simultaneous pair. Adjacent pairs retain one component.
    const middle = next() < 0.5 ? 1.57 : 1.81;
    const pairs = [
      [0.82, 2.15],
      [0.82, middle],
      [1.06, middle],
      [1.06, 2.15],
    ];
    pairs.forEach(([low, high], index) => {
      const start = index * 0.49;
      note(start, 0.29, [low, low], 0.83);
      note(start, 0.29, [high, high], 0.66);
    });
  } else if (form === "doppia") {
    const delay = 0.16 + 0.14 * next();
    note(0, 0.72, [0.89, 0.78, 0.72, 0.8], 0.8);
    note(0.85, 0.91, [0.8, 0.96, 0.91, 0.78], 0.8);
    note(delay, 0.48, [1.59, 2.12, 1.76], 0.65);
    note(0.84 + 0.12 * next(), 0.26, [1.92, 1.61], 0.58);
    note(1.33, 0.71, [1.5, 1.8 + 0.23 * next(), 1.57, 1.43], 0.66);
  } else if (form === "scambio") {
    const reply = 1.0 + 0.22 * next();
    note(0, 0.27, [1, 1.3, 1.17]);
    note(0.36, 0.12, [1.2, 1.14], 0.74);
    note(0.56, 0.22, [0.97, 1.03]);
    note(reply, 0.24, [1.2, 1.14], 0.7);
    note(reply + 0.37, 0.43, [1.04, 1.31, 0.87], 0.93);
    if (next() < 0.45) note(reply + 0.9, 0.15, [0.87, 0.83], 0.72);
  } else if (form === "coro") {
    // Fixed number of independent agents. Onsets gather, coincide, then drift apart.
    const count = 5;
    const gap = 0.083 + 0.023 * next();
    for (let i = 0; i < count; i++) {
      const voice = 0.85 + i * 0.068;
      const weight = 0.48 + 0.1 * next();
      note(i * gap, 0.24, [voice, voice * 1.03], weight);
      note(0.7 + i * gap * 0.44, 0.22, [voice, voice * 1.04], weight);
      note(1.2 + i * 0.004, 0.27, [voice, voice], weight);
      const release = i % 2 ? 1.79 + 0.02 * i : 1.65 + 0.08 * i;
      note(release, 0.34, [voice, voice * (i % 2 ? 1.18 : 0.86)], weight);
    }
  } else {
    throw Error("Forma sconosciuta");
  }
  return events.map((event) => ({
    ...event,
    start: 0.038 + event.start * clock,
    length: event.length * clock,
  }));
}

function interpolate(points, fraction) {
  const cursor = fraction * (points.length - 1);
  const a = Math.min(points.length - 2, Math.floor(cursor));
  const u = cursor - a;
  return points[a] + (points[a + 1] - points[a]) * u * u * (3 - 2 * u);
}

// A damped resonator driven by noise or impacts; its frequency can follow a gesture.
function resonator(bandwidth) {
  const r = Math.exp((-Math.PI * bandwidth) / rate);
  let y1 = 0,
    y2 = 0;
  return (input, frequency) => {
    const w = (TAU * frequency) / rate;
    const out =
      (1 - r) * Math.sin(w) * input + 2 * r * Math.cos(w) * y1 - r * r * y2;
    y2 = y1;
    y1 = out;
    return out;
  };
}

const baseHz = {
  urto: 385,
  ancia: 188,
  attrito: 520,
  camera: 143,
  getto: 705,
  circuito: 340,
  fruscio: 690,
};

function excite(material, event, next) {
  const length = Math.max(2, Math.round(event.length * rate));
  const samples = new Float32Array(length);
  const body = resonator(43),
    brightness = resonator(96);
  let p = 0,
    cycle = 1,
    sinceStrike = 0,
    stroke = 1;
  let noiseState = 0;
  const offset = next() * TAU;
  for (let i = 0; i < length; i++) {
    const t = i / rate,
      u = i / (length - 1);
    const shape = interpolate(event.pitches, u);
    const f = baseHz[material] * shape;
    const noise = 2 * next() - 1;
    noiseState += 0.16 * (noise - noiseState);
    const air = noise - noiseState;
    const rise = Math.min(1, t / Math.min(0.045, event.length * 0.2));
    const fall = Math.min(
      1,
      (length - i - 1) / rate / Math.min(0.1, event.length * 0.3),
    );
    const smooth = rise * rise * (3 - 2 * rise) * fall * fall * (3 - 2 * fall);
    p += (TAU * f) / rate;
    let value;
    switch (material) {
      case "urto": {
        // A held gesture becomes a roll; the short pulse remains a single strike.
        if (cycle >= 1) {
          cycle = 0;
          sinceStrike = 0;
          stroke = 0.78 + 0.22 * next();
        }
        const ring = TAU * f * sinceStrike;
        value =
          stroke *
            (Math.sin(ring) +
              0.66 * Math.sin(2.62 * ring) +
              0.4 * Math.sin(4.09 * ring)) *
            Math.exp(-sinceStrike / 0.021) +
          0.75 * air * Math.exp(-sinceStrike / 0.004);
        cycle += (12 + 8 * u) / rate;
        sinceStrike += 1 / rate;
        value *=
          Math.min(1, t / 0.0015) *
          Math.min(1, (length - i - 1) / rate / 0.008);
        break;
      }
      case "ancia": {
        const flutter = Math.sin(TAU * 5.7 * t + offset);
        const drive =
          Math.sin(p + 0.27 * Math.sin(2 * p) + 0.04 * flutter) +
          0.35 * Math.sin(3 * p) +
          0.18 * Math.sin(5 * p);
        value =
          smooth *
          (drive * (0.75 + 0.13 * flutter) +
            1.4 * body(noise, 910) +
            0.17 * air * Math.exp(-t / 0.09));
        break;
      }
      case "attrito": {
        if (cycle >= 1) {
          cycle = 0;
          sinceStrike = 0;
          stroke = 0.67 + 0.33 * next();
        }
        const scrape = TAU * f * sinceStrike;
        const tooth =
          stroke *
          (Math.sin(scrape) + 0.46 * Math.sin(2.83 * scrape)) *
          Math.exp(-sinceStrike / 0.009);
        value =
          smooth *
          (tooth +
            0.72 * air * Math.exp(-sinceStrike / 0.004) +
            2 * brightness(noise, 3 * f));
        cycle += ((23 + 47 * Math.sin(Math.PI * u) ** 2) * shape) / rate;
        sinceStrike += 1 / rate;
        break;
      }
      case "camera": {
        const ripple = 0.12 * Math.sin(TAU * 8.3 * t + offset);
        const pressure =
          Math.sin(p + ripple) +
          0.55 * Math.sin(2 * p + ripple) +
          0.17 * Math.sin(4 * p);
        const swell = 0.63 + 0.37 * Math.sin(Math.PI * u);
        value =
          smooth *
          swell *
          (pressure +
            0.23 * Math.sin(p * 0.51) +
            2.7 * body(noise, 520 * shape));
        break;
      }
      case "getto": {
        const slip =
          0.35 * Math.exp(-t / 0.055) + 0.12 * Math.sin(TAU * 6.2 * t + offset);
        value =
          smooth *
          (Math.sin(p + slip) +
            0.15 * Math.sin(2 * p) +
            0.1 * Math.sin(3 * p) +
            3.8 * brightness(air, 1.8 * f));
        break;
      }
      case "circuito": {
        const lower = Math.sin(
          p + 0.65 * Math.exp(-t / 0.042) * Math.sin(p * 2.7),
        );
        const upper = Math.sin(2.43 * p + 0.21 * Math.sin(p));
        value =
          smooth *
          (lower + 0.54 * upper + 0.11 * Math.sin(3 * p)) *
          (0.91 + 0.09 * Math.sin(TAU * 27 * t));
        break;
      }
      case "fruscio": {
        const low = body(noise, 0.74 * f),
          high = brightness(noise, 2.1 * f);
        const sweep = 0.5 - 0.5 * Math.cos(Math.PI * u);
        value =
          smooth *
          (low * (1 - 0.8 * sweep) +
            high * (0.25 + 0.75 * sweep) +
            0.012 * air);
        break;
      }
      default:
        throw Error("Materia sconosciuta");
    }
    samples[i] = value * event.gain;
  }
  return samples;
}

export function render(material, form, variation = 0) {
  const events = score(form, variation);
  const end = Math.max(...events.map((e) => e.start + e.length)) + 0.07;
  const samples = new Float32Array(Math.ceil(end * rate));
  const next = random(0x9e3779b9 ^ Math.imul(variation + 3, 2246822519));
  for (const event of events) {
    const part = excite(material, event, next),
      pos = Math.round(event.start * rate);
    for (let i = 0; i < part.length; i++) samples[pos + i] += part[i];
  }
  let peak = 0,
    energy = 0;
  for (const sample of samples) {
    peak = Math.max(peak, Math.abs(sample));
    energy += sample * sample;
  }
  const level = Math.min(
    0.7 / peak,
    0.115 / Math.sqrt(energy / samples.length),
  );
  for (let i = 0; i < samples.length; i++) samples[i] *= level;
  return samples;
}
