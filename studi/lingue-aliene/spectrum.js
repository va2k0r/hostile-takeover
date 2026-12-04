// Display short-time energy at logarithmically spaced frequencies (Goertzel).
// One Hann window per column. The upper and lower edges are 6 kHz and 100 Hz.
export function drawSpectrum(canvas, samples, rate) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  const pixels = context.createImageData(width, height);
  const energy = new Float32Array(width * height);
  const windowSize = 512;
  const hann = Float32Array.from(
    { length: windowSize },
    (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (windowSize - 1)),
  );
  const coefficients = Float32Array.from({ length: height }, (_, y) => {
    const hz = 6000 * (100 / 6000) ** (y / (height - 1));
    return 2 * Math.cos((2 * Math.PI * hz) / rate);
  });
  const windowed = new Float32Array(windowSize);
  let max = 0;
  for (let x = 0; x < width; x++) {
    const start =
      Math.round((x * (samples.length - 1)) / (width - 1)) - windowSize / 2;
    for (let i = 0; i < windowSize; i++)
      windowed[i] = (samples[start + i] || 0) * hann[i];
    for (let y = 0; y < height; y++) {
      const coeff = coefficients[y];
      let a = 0,
        b = 0;
      for (let i = 0; i < windowSize; i++) {
        const c = windowed[i] + coeff * a - b;
        b = a;
        a = c;
      }
      const power = Math.max(0, a * a + b * b - coeff * a * b);
      energy[y * width + x] = power;
      max = Math.max(max, power);
    }
  }
  const palette = [
    [13, 23, 21],
    [26, 47, 45],
    [40, 93, 82],
    [91, 174, 144],
    [196, 222, 174],
    [255, 215, 154],
  ];
  for (let i = 0; i < energy.length; i++) {
    const db = 10 * Math.log10(Math.max(1e-12, energy[i] / (max || 1)));
    const pos = Math.min(1, Math.max(0, 1 + db / 58)) * (palette.length - 1);
    const lo = Math.min(Math.floor(pos), palette.length - 2);
    for (let k = 0; k < 3; k++) {
      pixels.data[4 * i + k] =
        palette[lo][k] + (palette[lo + 1][k] - palette[lo][k]) * (pos - lo);
    }
    pixels.data[4 * i + 3] = 255;
  }
  context.putImageData(pixels, 0, 0);
}
