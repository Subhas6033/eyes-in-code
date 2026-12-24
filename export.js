const dialog = $("save");
let downloadURL;
function settings() {
  const ext = $("format").value.toLowerCase(),
    ratio = val("ratio"),
    gif = ext === "gif",
    still = ext === "png";
  const side = gif ? 360 : val("size"),
    fps = gif ? 10 : val("fps"),
    seconds = gif ? Math.min(6, val("length")) : val("length");
  const even = (x) => Math.round(x / 2) * 2;
  const width = even(side * Math.max(1, ratio)),
    height = even(side / Math.min(1, ratio));
  const soundOn = !!track && ext === "webm";
  $("fps").disabled = gif || still;
  $("size").disabled = gif;
  $("spec").textContent =
    width +
    " × " +
    height +
    (still
      ? " · Current frame"
      : " · " +
        seconds +
        "s · " +
        fps +
        " fps" +
        (soundOn
          ? " · With audio"
          : track
            ? " · Silent (select WebM for audio)"
            : " · Silent"));
  return { ext, width, height, fps, seconds, soundOn };
}
function clearLink() {
  $("check").pause();
  $("check").removeAttribute("src");
  $("check").hidden = $("again").hidden = true;
  if (downloadURL) URL.revokeObjectURL(downloadURL);
  $("progress").textContent = "";
}
$("exportBtn").onclick = () => {
  if (!faces.length) return notice("Choose a portrait first.");
  if (stream)
    return notice("Stop the camera to freeze your portrait before export.");
  if (track) $("format").value = "WebM";
  clearLink();
  settings();
  dialog.showModal();
};
dialog.onchange = () => {
  clearLink();
  settings();
};
dialog.onclose = () => $("check").pause();
dialog.oncancel = (e) => {
  if (busy) e.preventDefault();
};
async function addSound(muxer, seconds) {
  if (!window.AudioEncoder)
    throw Error("Opus audio encoding unavailable. Try Chrome.");
  const mix = new OfflineAudioContext(2, 48000 * seconds, 48000);
  const src = mix.createBufferSource(),
    level = mix.createGain();
  src.buffer = track;
  level.gain.value = val("volume") / 100;
  src.connect(level);
  level.connect(mix.destination);
  src.start(0, val("trim"));
  const data = await mix.startRendering();
  let error;
  const enc = new AudioEncoder({
    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
    error: (e) => (error = e),
  });
  try {
    enc.configure({
      codec: "opus",
      sampleRate: 48000,
      numberOfChannels: 2,
      bitrate: 128000,
    });
    for (let i = 0; i < data.length; i += 960) {
      const block = new Float32Array(1920);
      for (let c = 0; c < 2; c++)
        block.set(data.getChannelData(c).subarray(i, i + 960), c * 960);
      const frame = new AudioData({
        format: "f32-planar",
        sampleRate: 48000,
        numberOfChannels: 2,
        numberOfFrames: 960,
        timestamp: Math.round((i * 1e6) / 48000),
        data: block,
      });
      enc.encode(frame);
      frame.close();
    }
    await enc.flush();
    if (error) throw error;
  } finally {
    if (enc.state !== "closed") enc.close();
  }
}
async function renderClip({ ext, width, height, fps, seconds, soundOn }) {
  const out = document.createElement("canvas");
  out.width = width;
  out.height = height;
  const g = out.getContext("2d", {
    alpha: false,
    willReadFrequently: ext === "gif",
  });
  if (ext === "png") {
    draw(g, time);
    return new Promise((resolve) => out.toBlob(resolve));
  }
  const count = fps * seconds;
  const report = async (i) => {
    $("progress").textContent =
      "Rendering " + Math.floor((100 * i) / count) + "%";
    await new Promise((r) => setTimeout(r, 1));
  };
  if (ext === "gif") {
    const gif = GIF.GIFEncoder();
    const rgb = (id) =>
      $(id)
        .value.slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16));
    const a = rgb("bg"),
      b = rgb("fg");
    const palette = Array.from({ length: 128 }, (_, i) =>
      a.map((v, j) => Math.round(v + ((b[j] - v) * i) / 127)),
    );
    for (let i = 0; i < count; i++) {
      draw(g, i / fps);
      const pixels = g.getImageData(0, 0, width, height).data;
      gif.writeFrame(GIF.applyPalette(pixels, palette), width, height, {
        palette,
        delay: 100,
        repeat: 0,
      });
      await report(i);
    }
    gif.finish();
    return new Blob([gif.bytes()], { type: "image/gif" });
  }
  if (!window.VideoEncoder)
    throw Error(
      "Video encoding unavailable. Use Chrome on localhost or HTTPS.",
    );
  const mp4 = ext === "mp4",
    lib = mp4 ? Mp4Muxer : WebMMuxer;
  const config = {
    codec: mp4
      ? width * height > 2097152
        ? "avc1.420033"
        : "avc1.420028"
      : "vp8",
    width,
    height,
    framerate: fps,
    bitrate: Math.min(48000000, width * height * 7),
    latencyMode: "realtime",
  };
  if (mp4) config.avc = { format: "avc" };
  if (!(await VideoEncoder.isConfigSupported(config)).supported)
    throw Error("Unsupported encoder. Try another format or resolution.");
  const target = new lib.ArrayBufferTarget();
  const options = {
    target,
    video: { codec: mp4 ? "avc" : "V_VP8", width, height, frameRate: fps },
    firstTimestampBehavior: "offset",
  };
  if (mp4) options.fastStart = "in-memory";
  if (soundOn)
    options.audio = { codec: "A_OPUS", sampleRate: 48000, numberOfChannels: 2 };
  const muxer = new lib.Muxer(options);
  if (soundOn) await addSound(muxer, seconds);
  let failure,
    encoded = 0;
  const encoder = new VideoEncoder({
    output(chunk, meta) {
      try {
        muxer.addVideoChunk(chunk, meta);
        encoded++;
      } catch (e) {
        failure = e;
      }
    },
    error: (e) => (failure = e),
  });
  try {
    encoder.configure(config);
    const stamp = (i) => Math.round((i * 1e6) / fps);
    for (let i = 0; i < count; i++) {
      if (failure) throw failure;
      draw(g, i / fps);
      const frame = new VideoFrame(out, {
        timestamp: stamp(i),
        duration: stamp(i + 1) - stamp(i),
      });
      try {
        encoder.encode(frame, { keyFrame: i % (2 * fps) === 0 });
      } finally {
        frame.close();
      }
      if (encoder.encodeQueueSize >= 5) await encoder.flush();
      if (i % 5 === 0) await report(i);
    }
    await encoder.flush();
    if (failure || encoded !== count) throw failure || Error("Missing frames");
    muxer.finalize();
    return new Blob([target.buffer], { type: "video/" + ext });
  } finally {
    if (encoder.state !== "closed") encoder.close();
  }
}
$("render").onclick = async () => {
  const opts = settings(),
    resume = playing;
  clearLink();
  play(false);
  manual = null;
  busy = true;
  const fields = dialog.querySelectorAll("button,select");
  fields.forEach((el) => (el.disabled = true));
  try {
    const blob = await renderClip(opts);
    if (!blob?.size) throw Error("Empty export. Try a smaller size.");
    downloadURL = URL.createObjectURL(blob);
    if (blob.type.startsWith("video")) {
      const v = $("check");
      v.src = downloadURL;
      v.hidden = false;
      await new Promise((resolve, reject) => {
        const timer = setTimeout(
          () => reject(Error("Preview timed out")),
          15000,
        );
        v.onloadeddata = () => {
          clearTimeout(timer);
          resolve();
        };
        v.onerror = () => {
          clearTimeout(timer);
          reject(Error("Playback failed. Try another format."));
        };
        v.load();
      });
    }
    const a = $("again");
    a.href = downloadURL;
    a.download = "Blink-Studio." + opts.ext;
    a.hidden = false;
    a.click();
    $("progress").textContent =
      "Ready · " + (blob.size / 1e6).toFixed(2) + " MB";
  } catch (e) {
    $("progress").textContent = e.message;
  } finally {
    busy = false;
    fields.forEach((el) => (el.disabled = false));
    settings();
    if (resume && !$("check").hidden)
      dialog.addEventListener("close", () => play(true), { once: true });
    else play(resume);
  }
};
