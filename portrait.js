const $ = (id) => document.getElementById(id);
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
async function loadModels() {
  const tf = faceapi.tf;
  await tf.setBackend("cpu");
  await tf.ready();
  for (const [net, name] of [
    [faceapi.nets.tinyFaceDetector, "tiny_face_detector_model"],
    [faceapi.nets.faceLandmark68Net, "face_landmark_68_model"],
  ]) {
    const [encoded, specs] = weights[name];
    const data = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    net.loadFromWeightMap(tf.io.decodeWeights(data.buffer, specs));
  }
}
async function locate(img) {
  ready ??= loadModels();
  await ready;
  for (const inputSize of img instanceof HTMLCanvasElement
    ? [224]
    : [416, 320, 608]) {
    const options = new faceapi.TinyFaceDetectorOptions({
      inputSize,
      scoreThreshold: 0.32,
    });
    const result = await faceapi
      .detectSingleFace(img, options)
      .withFaceLandmarks();
    if (result) return result.landmarks;
  }
}
function eye(p) {
  const a = p[0],
    b = p[3],
    dx = b.x - a.x,
    dy = b.y - a.y,
    w = Math.hypot(dx, dy);
  const c = dx / w,
    s = dy / w;
  const y = (i) => (p[i].y - a.y) * c - (p[i].x - a.x) * s;
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    c,
    s,
    w: w * 1.12,
    upper: Math.max(0.14 * w, -0.62 * (y(1) + y(2)) + 0.105 * w),
    lower: Math.max(0.12 * w, 0.6 * (y(4) + y(5)) + 0.065 * w),
  };
}
let ready;
const val = (id) => +$(id).value;
const clamp = (x) => Math.min(1, Math.max(0, x));
const random = (i) => {
  let n = Math.sin(i * 12.9898) * 43758.545;
  return n - Math.floor(n);
};
async function scan(img, sample = false) {
  // Cached local detection for the bundled demo only.
  const face = sample
    ? {
        getJawOutline: () => [
          { x: 338.85594412824696, y: 501.3707606446748 },
          { x: 346.0619337870795, y: 588.0644150030619 },
          { x: 363.799405471893, y: 672.2422699582582 },
          { x: 381.4040076746661, y: 744.8799930465227 },
          { x: 409.5317638679463, y: 826.4487533223635 },
          { x: 451.79374814173764, y: 891.8482725274569 },
          { x: 501.2279242291171, y: 941.8321977508074 },
          { x: 566.686662138911, y: 992.5470142018801 },
          { x: 665.1400341107566, y: 1017.0677314651018 },
          { x: 762.0010809614379, y: 984.0922354114061 },
          { x: 826.1210308983046, y: 930.6217066895967 },
          { x: 876.7062528445441, y: 880.7025943648821 },
          { x: 918.7707217051703, y: 809.0791593444353 },
          { x: 946.9816042496878, y: 727.0104460370546 },
          { x: 961.4841850115973, y: 650.8106984150415 },
          { x: 974.6227212264258, y: 568.4627751958376 },
          { x: 980.1865597083289, y: 480.07049999654345 },
        ],
        getLeftEye: () => [
          { x: 452.74956494710034, y: 500.06348147511534 },
          { x: 480.90628564498013, y: 486.3621529889112 },
          { x: 522.2921913876254, y: 485.53145139932684 },
          { x: 561.0055914535243, y: 508.85405942320875 },
          { x: 526.5750287487227, y: 522.4746628057962 },
          { x: 483.113819213124, y: 519.0006670308119 },
        ],
        getRightEye: () => [
          { x: 734.3176011755187, y: 504.3137393844133 },
          { x: 771.0943953706939, y: 476.31013147056154 },
          { x: 815.4770196988303, y: 475.04681504786066 },
          { x: 845.3585796072203, y: 492.9028953564172 },
          { x: 815.6198875620086, y: 512.0152747583395 },
          { x: 771.3066358878333, y: 511.1271390271192 },
        ],
      }
    : await locate(img);
  if (!face)
    throw Error("No face found. Try a closer portrait with both eyes visible.");
  const jaw = face.getJawOutline(),
    a = jaw[0],
    b = jaw[16],
    w = Math.hypot(b.x - a.x, b.y - a.y);
  const c = document.createElement("canvas"),
    g = c.getContext("2d");
  c.width = c.height = 900;
  const scale = 560 / w;
  const map = (p) => ({
    x: 450 + (p.x - (a.x + b.x) / 2) * scale,
    y: 427 + (p.y - (a.y + b.y) / 2) * scale,
  });
  const eyes = [face.getLeftEye(), face.getRightEye()].map((p) =>
    eye(p.map(map)),
  );
  if (eyes.some((e) => !(e.w > 25))) throw Error("Both eyes must be visible.");
  if (!sample) {
    const path = new Path2D();
    for (const p of jaw.map(map)) path.lineTo(p.x, p.y);
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const arc = (p) => map({ x: p.x + 0.69 * dy, y: p.y - 0.69 * dx });
    path.bezierCurveTo(...[arc(b), arc(a), map(a)].flatMap((p) => [p.x, p.y]));
    g.clip(path);
  }
  const { x, y } = map({ x: 0, y: 0 });
  g.drawImage(img, x, y, img.width * scale, img.height * scale);
  return { data: g.getImageData(0, 0, 900, 900).data, eyes, sample };
}
function build(face) {
  const step = (face.step = 900 / (65 + val("density") * 1.5));
  const chars = Array.from(
    (sets[style][2] || $("letters").value).replace(/\s/g, "") || "±",
  );
  const points = (face.points = []);
  for (let y = step; y < 900; y += step)
    for (let x = step; x < 900; x += step * 0.89) {
      const i = (Math.floor(y) * 900 + Math.floor(x)) * 4,
        d = face.data;
      if (!d[i + 3]) continue;
      const light = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
      let alpha = clamp(
        ((((light - 0.45) * val("contrast")) / 100 + 0.45) *
          val("brightness")) /
          100,
      );
      if (face.sample) alpha *= clamp(Math.min(x, 900 - x, y, 900 - y) / 110);
      if (alpha < 0.035) continue;
      const seed = random(i),
        p = { x, y, alpha, seed, ch: chars[Math.floor(seed * chars.length)] };
      face.eyes.forEach((e, id) => {
        const dx = x - e.x,
          dy = y - e.y,
          u = (dx * e.c + dy * e.s) / (e.w * 0.55),
          v = dy * e.c - dx * e.s;
        const edge = Math.sqrt(Math.max(0, 1 - u * u));
        if (Math.abs(u) < 1 && v >= -e.upper * edge && v <= e.lower * edge) {
          p.eye = id;
          p.shift = e.lower * edge * 0.52 - v;
        }
      });
      points.push(p);
    }
}
function closure(t, id) {
  if (stream) return 0;
  const pattern = $("pattern").value;
  let delta = Infinity;
  const pulse = (x) => {
    if (x >= 0) delta = Math.min(delta, x);
  };
  if (manual && t >= manual.at && t - manual.at < 0.65) {
    if (manual.eye === 2 || id === manual.eye) pulse(t - manual.at);
  } else if (
    pattern !== "Still" &&
    pattern !== (id ? "Wink left" : "Wink right")
  ) {
    if (synced()) {
      for (const b of beats) pulse(t + val("trim") - b);
    } else {
      let at = 0.82;
      for (let i = 0; at <= t; i++) {
        pulse(t - at);
        if (
          pattern === "Double" ||
          (pattern === "Natural" && random(i + 17) < 0.32)
        )
          pulse(t - at - 0.39);
        at +=
          val("interval") *
          (pattern === "Natural" ? 0.72 + 0.55 * random(i + 3) : 1);
      }
    }
  }
  const phase = (delta * val("speed")) / 100;
  return phase < 0.1
    ? Math.sin(phase * 15.708)
    : phase < 0.145
      ? 1
      : clamp(1 - (phase - 0.145) / 0.18) ** 2;
}
function draw(g, t) {
  const { width: W, height: H } = g.canvas,
    n = faces.length,
    fg = $("fg").value,
    effect = $("effect").value;
  g.fillStyle = $("bg").value;
  g.fillRect(0, 0, W, H);
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const text = $("caption").value.trim(),
    unit = Math.min(W, H);
  const pulse = synced()
    ? beats.reduce(
        (v, b) => Math.max(v, clamp(1 - Math.abs(t + val("trim") - b) * 5)),
        0,
      )
    : 0;
  const intro =
    effect === "Developer love" ? Math.min(1.9, val("length") * 0.4) : 0;
  if (t < intro) {
    const code = 'const love = blink("you");';
    g.font = unit * 0.056 + "px monospace";
    g.fillText(
      code.slice(0, Math.ceil((t / intro) * code.length)) + "_",
      W / 2,
      H / 2,
      W * 0.9,
    );
    return;
  }
  const closed = [closure(t, 0), closure(t, 1)];
  faces.forEach((f, j) => {
    const strip = $("crop").value === "Eyes",
      center = (f.eyes[0].y + f.eyes[1].y) / 2;
    const side = strip
      ? (Math.min((W / n) * 1.48, H * 3.4) * val("zoom")) / 100
      : (Math.min((W / n) * (f.sample ? 1 : 1.32), H * (text ? 0.96 : 1.1)) *
          (1 + pulse * 0.035) *
          val("zoom")) /
        100;
    g.save();
    g.beginPath();
    g.rect((j * W) / n, 0, W / n, H);
    g.clip();
    g.translate(
      (W * (j + 0.5)) / n - side / 2,
      H * (text ? 0.455 : 0.5) - side * (strip ? center / 900 : 0.5),
    );
    g.scale(side / 900, side / 900);
    if (strip) {
      g.beginPath();
      g.rect(0, center - 87, 900, 174);
      g.clip();
    }
    g.font = "bold " + f.step * 1.23 + "px monospace";
    const progress = t / val("length"),
      spread =
        effect === "Particles"
          ? Math.max(0, Math.cos(progress * Math.PI * 2)) ** 3
          : 0;
    for (const p of f.points) {
      let { x, y, alpha } = p;
      if (p.eye != null) {
        const e = f.eyes[p.eye],
          k = closed[p.eye];
        x -= e.s * p.shift * k;
        y += e.c * p.shift * k;
        alpha = alpha * (1 - k) + 0.13 * k;
      }
      if (effect === "Matrix rain") {
        const edge =
          (progress * 2.6 + random(x) * 0.6 - 0.6 + pulse * 0.1) * 1050 - y;
        if (edge < 0) continue;
        if (edge < 70) alpha = 1;
      } else if (spread) {
        x += spread * (p.seed - 0.5) * 1350;
        y += spread * (random(p.x + p.y) - 0.5) * 1200;
        alpha *= 1 - 0.65 * spread;
      }
      g.globalAlpha = alpha;
      g.fillText(p.ch, x, y);
    }
    g.restore();
  });
  if (text) {
    g.font = "500 " + unit * 0.047 + "px sans-serif";
    g.fillText(text, W / 2, H * 0.925, W * 0.88);
  }
}
