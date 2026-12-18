// Arma las capas del parallax de la portada a partir de la foto maestra.
// Las capas generadas en Gemini (sobre magenta) solo aportan la silueta;
// los píxeles visibles salen siempre de la maestra, así no hay saltos de luz.
const s = require(require.resolve("sharp", { paths: [process.cwd()] }));
const DIR = "materiales/hero-capas/";
const canal = (buf, W, H) => s(buf, { raw: { width: W, height: H, channels: 1 } });
const unCanal = async (img) => (await img.extractChannel(0).raw().toBuffer());

(async () => {
  const maestra = await s(DIR + "maestra.png").removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = maestra.info;
  const M = maestra.data;

  const silueta = async (nombre) => {
    const { data } = await s(DIR + `capa-${nombre}.png`).resize(W, H, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const a = Buffer.alloc(W * H);
    for (let i = 0; i < W * H; i++) {
      const m = Math.min(data[i * 3], data[i * 3 + 2]) - data[i * 3 + 1];
      a[i] = m <= 40 ? 255 : m >= 150 ? 0 : Math.round(255 * (1 - (m - 40) / 110));
    }
    return a;
  };

  const siluetas = {};
  for (const nombre of ["ciudad", "costa"]) {
    const a = await silueta(nombre);
    siluetas[nombre] = a;
    // borde suave y ligeramente hacia dentro, para que no arrastre mar
    const suave = await unCanal(canal(a, W, H).blur(1.6).linear(1.1, -18));
    const rgba = Buffer.alloc(W * H * 4);
    for (let i = 0; i < W * H; i++) {
      rgba[i * 4] = M[i * 3]; rgba[i * 4 + 1] = M[i * 3 + 1]; rgba[i * 4 + 2] = M[i * 3 + 2];
      rgba[i * 4 + 3] = suave[i];
    }
    await s(rgba, { raw: { width: W, height: H, channels: 4 } })
      .webp({ quality: 82, alphaQuality: 92 }).toFile(`public/images/hero-capa-${nombre}.webp`);
    let n = 0; for (let i = 0; i < W * H; i++) if (suave[i] > 128) n++;
    console.log(nombre, "cobertura", (100 * n / (W * H)).toFixed(1) + "%");
  }

  // Fondo: la maestra, salvo detrás de la tierra, donde va el mar generado
  // (es lo único que se descubre cuando los planos se separan).
  const fondoGen = await s(DIR + "capa-fondo.png").resize(W, H, { fit: "fill" }).removeAlpha().raw().toBuffer();
  const tierra = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) tierra[i] = Math.max(siluetas.ciudad[i], siluetas.costa[i]);
  const tierraAmplia = await unCanal(canal(tierra, W, H).blur(28).linear(1.8, 0));
  const out = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const t = tierraAmplia[i] / 255;
    for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(M[i * 3 + k] * (1 - t) + fondoGen[i * 3 + k] * t);
  }
  await s(out, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 80 }).toFile("public/images/hero-capa-fondo.webp");
  console.log("fondo ok");
})();
