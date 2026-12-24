const sets = [
  ["Math", "±×", "×+−=÷±√π∑∞"],
  ["Binary", "01", "01"],
  ["ASCII", "#@", "@#%$&*:."],
  ["Hearts", "♡", "♥♡"],
  ["Code", "</>", "{}[]<>/;="],
  ["Custom", "Aa", ""],
];
let style = 0,
  faces = [],
  stream,
  manual,
  playing = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  time = 0,
  last = performance.now(),
  busy = false,
  loading = false,
  adding = false,
  timer;
let audio,
  track,
  node,
  gain,
  beats = [];
const synced = () => track && $("sync").checked && beats.length;
const notice = (msg, ms = 3600) => {
  clearTimeout(timer);
  $("notice").textContent = msg;
  $("notice").hidden = !msg;
  if (ms) timer = setTimeout(() => ($("notice").hidden = true), ms);
};
function range(group, id, label, min, max, value, unit = "%", step = 1) {
  $(group).insertAdjacentHTML(
    "beforeend",
    "<label>" +
      label +
      '<output></output><input id="' +
      id +
      '" type="range" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '" value="' +
      value +
      '" data-unit="' +
      unit +
      '"></label>',
  );
}
range("ranges", "density", "Density", 0, 100, 58);
range("ranges", "brightness", "Brightness", 20, 200, 150);
range("ranges", "contrast", "Contrast", 20, 200, 90);
range("motion", "length", "Clip length", 2, 30, 8, "s");
range("motion", "interval", "Blink interval", 1, 8, 3, "s", 0.1);
range("motion", "speed", "Eyelid speed", 60, 180, 100);
range("motion", "zoom", "Portrait scale", 60, 150, 100);
range("mix", "trim", "Start at", 0, 0, 0, "s", 0.1);
range("mix", "volume", "Volume", 0, 100, 70);
function button(parent, html, action) {
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = html;
  b.onclick = action;
  $(parent).append(b);
  return b;
}
sets.forEach(([name, icon], i) =>
  button("sets", "<b>" + icon + "</b>" + name, () => {
    const styleBefore = style;
    style = i;
    if (i === 3 && $("fg").value === "#ffffff") $("fg").value = "#ff8ea9";
    else if (i !== 3 && $("fg").value === "#ff8ea9" && styleBefore === 3)
      $("fg").value = "#ffffff";
    if (i === 4) $("effect").value = "Developer love";
    else if ($("effect").value === "Developer love")
      $("effect").value = "Classic";
    refresh();
    seek(0);
  }),
);
for (const c of [
  "#ffffff",
  "#c3ff90",
  "#8cbcff",
  "#69e7da",
  "#94ef97",
  "#ffda83",
  "#ff9d75",
  "#ff8ea9",
]) {
  const b = button("swatches", "", () => {
    $("fg").value = c;
    refresh();
  });
  b.style.background = c;
  b.title = c;
}
const tabs = [...document.querySelectorAll("nav button")];
tabs.forEach(
  (b, i) =>
    (b.onclick = () =>
      tabs.forEach((el, k) => {
        el.classList.toggle("active", k === i);
        document.querySelectorAll(".panel")[k].hidden = k !== i;
      })),
);
function meter(el) {
  el.style.setProperty(
    "--pos",
    (100 * (+el.value - el.min)) / (el.max - el.min || 1) + "%",
  );
  if (el.dataset.unit)
    el.previousElementSibling.value = el.value + el.dataset.unit;
}
function refresh() {
  for (const el of document.querySelectorAll("input[type=range]")) meter(el);
  for (const el of [$("fg"), $("bg")])
    el.nextElementSibling.value = el.value.toUpperCase();
  Array.from($("sets").children).forEach((b, i) =>
    b.classList.toggle("active", style === i),
  );
  for (const b of $("swatches").children)
    b.classList.toggle("active", b.title === $("fg").value);
  $("customRow").hidden = style !== 5;
  $("total").textContent = stamp(val("length"));
  $("seek").max = val("length");
  faces.forEach(build);
  draw(ctx, time);
}
function layout() {
  const ratio = val("ratio");
  canvas.width = Math.round(Math.min(1440, 900 * ratio));
  canvas.height = Math.round(canvas.width / ratio);
  $("stage").classList.toggle("tall", ratio < 1);
  fit();
  draw(ctx, time);
}
function fit() {
  const s = $("stage"),
    k =
      Math.min(s.clientWidth / canvas.width, s.clientHeight / canvas.height) *
      (document.fullscreenElement ? 1 : 0.95);
  canvas.style.width = canvas.width * k + "px";
  canvas.style.height = canvas.height * k + "px";
}
new ResizeObserver(fit).observe($("stage"));
$("ratio").onchange = layout;
$("controls").oninput = (e) => {
  const id = e.target.id;
  if (id === "symbolSize") $("density").value = $("symbolSize").value;
  if (id === "density")
    $("symbolSize").value = [26, 58, 85].includes(val("density"))
      ? $("density").value
      : "custom";
  if (id === "song") return;
  refresh();
  if (["effect", "length", "trim", "pattern"].includes(id)) seek(0);
  if (gain) gain.gain.value = val("volume") / 100;
};
$("reset").onclick = () => {
  $("controls").reset();
  style = 0;
  removeAudio();
  $("ratio").selectedIndex = 0;
  $("origin").textContent = "";
  layout();
  refresh();
  seek(0);
};
$("help").onclick = () => $("guide").showModal();
document
  .querySelectorAll(".close")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : $("stage")
        .requestFullscreen()
        .catch(() => notice("Fullscreen unavailable"));
function stamp(t) {
  return "0:" + String(Math.floor(t)).padStart(2, "0");
}
function seek(t) {
  time = t;
  manual = null;
  last = performance.now();
  sound();
  update();
}
function update(tick = false) {
  $("clock").textContent = stamp(time);
  $("seek").value = time;
  meter($("seek"));
  const animated = $("effect").value !== "Classic" || synced() || stream;
  const key = animated ? null : closure(time, 0) + "," + closure(time, 1);
  if (!tick || !key || key !== update.previous) draw(ctx, time);
  update.previous = key;
}
const pauseIcon = $("play").innerHTML;
function play(on) {
  playing = on;
  last = performance.now();
  $("play").innerHTML = on
    ? pauseIcon
    : '<svg width="17" height="17" viewBox="0 0 16 16"><path d="M3 1L15 8L3 15Z" fill="currentColor"/></svg>';
  sound();
}
function loop(now) {
  if (playing && !busy) {
    time += Math.max(0, now - last) / 1000;
    if (time >= val("length")) seek(time % val("length"));
    else update(true);
  }
  last = now;
  requestAnimationFrame(loop);
}
$("seek").oninput = () => seek(val("seek"));
$("play").onclick = () => play(!playing);
document.addEventListener("keydown", (e) => {
  if (
    e.code === "Space" &&
    e.target === document.body &&
    !document.querySelector("dialog[open]")
  ) {
    e.preventDefault();
    play(!playing);
  }
});
["left", "right", "blink"].forEach(
  (id, eye) =>
    ($(id).onclick = () => {
      if (stream) return notice("Freeze the camera first.");
      if (
        time > val("length") - 0.6 ||
        ($("effect").value === "Developer love" && time < 2)
      )
        seek(val("length") * 0.5);
      manual = { eye, at: time };
      play(true);
    }),
);
function lock(on) {
  loading = on;
  for (const id of ["camera", "pair", "upload", "exportBtn"])
    $(id).disabled = on;
}
async function load(file, second = false) {
  if (loading || busy) return;
  lock(true);
  stopCamera();
  notice("Finding eyes…", 0);
  let url;
  try {
    if (
      file &&
      (!/^image\/(jpeg|png|webp|avif)$/.test(file.type) || file.size > 33554432)
    )
      throw Error("Choose a JPEG, PNG, WebP or AVIF up to 32 MB.");
    const img = new Image();
    img.src = file ? (url = URL.createObjectURL(file)) : "sample.png";
    await img.decode();
    if (img.width * img.height > 5e7)
      throw Error("Choose a photo below 50 megapixels.");
    const f = await scan(img, !file);
    faces = second && faces.length ? [faces[0], f] : [f];
    $("badge").hidden = !!file;
    $("pair").querySelector("span").textContent =
      faces.length === 2 ? "Remove" : "Couple";
    refresh();
    seek(0);
    notice("");
  } catch (e) {
    notice(e.message, 6500);
  } finally {
    lock(false);
    if (url) URL.revokeObjectURL(url);
  }
}
$("upload").onclick = () => {
  adding = false;
  $("photo").click();
};
$("pair").onclick = () => {
  if (faces.length === 2) {
    faces.pop();
    $("pair").querySelector("span").textContent = "Couple";
    $("badge").hidden = !faces[0].sample;
    update();
  } else {
    adding = true;
    $("photo").click();
  }
};
$("photo").onchange = (e) => {
  if (e.target.files.length) load(e.target.files[0], adding);
  e.target.value = "";
};
$("stage").ondragover = (e) => e.preventDefault();
$("stage").ondrop = (e) => {
  e.preventDefault();
  if (e.dataTransfer.files.length) load(e.dataTransfer.files[0]);
};
const video = document.createElement("video"),
  cameraIcon = $("camera").innerHTML;
video.muted = video.playsInline = true;
function stopCamera() {
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  video.srcObject = null;
  $("camera").innerHTML = cameraIcon;
  $("camera").title = "Live camera";
}
window.addEventListener("pagehide", stopCamera);
$("camera").onclick = async () => {
  if (stream) {
    stopCamera();
    notice("Camera stopped");
    return;
  }
  lock(true);
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640 },
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    $("camera").textContent = "Stop";
    $("camera").title = "Stop camera";
    play(true);
    const current = stream,
      c = document.createElement("canvas");
    c.width = video.videoWidth;
    c.height = video.videoHeight;
    async function capture() {
      if (current !== stream) return;
      if (!playing) {
        setTimeout(capture, 150);
        return;
      }
      c.getContext("2d").drawImage(video, 0, 0);
      try {
        const f = await scan(c);
        if (current !== stream) return;
        faces = [f];
        $("badge").hidden = true;
        $("pair").querySelector("span").textContent = "Couple";
        build(f);
        update();
        notice("");
      } catch {
        if (current === stream) notice("Look toward the camera");
      }
      setTimeout(capture, 65);
    }
    capture();
  } catch {
    stopCamera();
    notice("Camera unavailable. Check permissions and use localhost or HTTPS.");
  } finally {
    lock(false);
  }
};
function sound() {
  if (node) {
    node.stop();
    node = null;
  }
  if (!track || !playing || time + val("trim") >= track.duration) return;
  audio.resume();
  node = audio.createBufferSource();
  node.buffer = track;
  node.connect(gain);
  node.start(0, time + val("trim"));
}
function removeAudio() {
  track = null;
  beats = [];
  $("song").value = "";
  $("trim").max = 0;
  $("sync").checked = false;
  $("track").textContent =
    "Choose a local track. Export WebM to include audio.";
  sound();
  meter($("trim"));
}
$("clear").onclick = removeAudio;
$("song").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  removeAudio();
  try {
    audio ??= new AudioContext();
    await audio.resume();
    const data = await audio.decodeAudioData(await file.arrayBuffer());
    track = data;
    gain = audio.createGain();
    gain.gain.value = val("volume") / 100;
    gain.connect(audio.destination);
    $("trim").max = Math.max(0, data.duration - 0.1);
    const samples = data.getChannelData(0),
      size = Math.round(data.sampleRate * 0.05);
    let avg = 0;
    for (let i = 0; i < samples.length; i += size) {
      let energy = 0;
      for (let j = i; j < Math.min(i + size, samples.length); j += 4)
        energy += samples[j] ** 2;
      const t = i / data.sampleRate;
      if (
        energy > avg * 1.45 &&
        energy > 0.1 &&
        t - (beats.at(-1) ?? -1) > 0.44
      )
        beats.push(t);
      avg = 0.82 * avg + 0.18 * energy;
    }
    $("track").textContent =
      file.name +
      " · " +
      data.duration.toFixed(1) +
      "s · " +
      beats.length +
      " audio peaks. WebM includes sound.";
    seek(0);
    play(true);
  } catch {
    removeAudio();
    notice("Could not decode this audio file.");
  }
};
$("suggest").onclick = async () => {
  const b = $("suggest");
  b.disabled = true;
  try {
    if (
      !window.LanguageModel ||
      (await LanguageModel.availability()) !== "available"
    )
      throw Error();
    const model = await LanguageModel.create();
    try {
      $("caption").value = (
        await model.prompt(
          "Write one poetic caption under 50 characters for a blinking " +
            sets[style][0] +
            " symbol portrait. Output only the caption.",
        )
      )
        .trim()
        .slice(0, 65);
    } finally {
      model.destroy();
    }
    $("origin").textContent = "Generated by on-device AI";
  } catch {
    const lines = [
      "Infinity in a single glance",
      "Between zero and one, you",
      "A face in a thousand characters",
      "My heart skips a blink",
      "You’re my favorite line of code",
      "Your name in every glance",
    ];
    $("caption").value =
      $("caption").value === lines[style]
        ? "A moment between blinks"
        : lines[style];
    $("origin").textContent = "Preset suggestion · Local AI unavailable";
  } finally {
    b.disabled = false;
    update();
  }
};
layout();
refresh();
play(playing);
requestAnimationFrame(loop);
load();

canvas.onclick = () => $("blink").click();
