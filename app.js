(() => {
"use strict";
const root = document.getElementById("app");
const PREFIX = "guessfam-";
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LS = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad2 = n => String(n).padStart(2, "0");
const randCode = () => Array.from({ length: 4 }, () => ALPHA[Math.random() * ALPHA.length | 0]).join("");
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
const lev = (a, b) => { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1); } return d[m][n]; };
const LETTERS = ["A", "B", "C", "D"];
// Connection settings. Phones and the TV talk directly (WebRTC). More STUN servers help phones on different networks find each other;
// a TURN relay (optional, paste into config.js as window.GUESS_TURN) makes it work even when a direct path is blocked, e.g. phone on mobile data.
const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }, ...(window.GUESS_TURN || [])], iceCandidatePoolSize: 4 };
const STAGES = [4, 6, 8, 11, 15, 21, 30, 44, 70, 0]; // cells across; 0 = full resolution
const SECS = 20, REVEAL_MS = 7000;

function setMode(cls) { document.body.className = cls; document.documentElement.className = "m-" + cls; }
const darkPref = () => LS.get("guess.theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
function applyTheme(t) { document.documentElement.dataset.theme = t; document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0E0E0D" : "#F2F1ED"); }
applyTheme(darkPref());
const fsOK = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const fsBtn = () => fsOK() ? `<button class="theme fs" data-act="fs" type="button">${isFS() ? "Exit full screen" : "Full screen"}</button>` : "";
function toggleFS() {
  const d = document, el = d.documentElement;
  if (isFS()) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
}
["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => document.querySelectorAll(".fs").forEach(b => b.textContent = isFS() ? "Exit full screen" : "Full screen")));
const themeBtn = () => `<button class="theme" data-act="theme" type="button"><i></i>${document.documentElement.dataset.theme === "dark" ? "Light" : "Dark"}</button>`;
function show(html) { root.innerHTML = html; }

/* ================= LANDING ================= */
const joinParam = (new URLSearchParams(location.search).get("join") || "").toUpperCase();
let phoneSeen = !!joinParam; // this device is a phone (opened from the QR code): no music here
const urlJoin = () => (new URLSearchParams(location.search).get("join") || "").toUpperCase();
const actions = {};
actions.fs = () => toggleFS();
actions.theme = (d, el) => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; LS.set("guess.theme", t); applyTheme(t); document.querySelectorAll(".theme:not(.fs):not(.snd):not(.trk)").forEach(b => b.innerHTML = `<i></i>${t === "dark" ? "Light" : "Dark"}`); window.dispatchEvent(new Event("themechange")); };
root.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (t && actions[t.dataset.act]) actions[t.dataset.act](t.dataset, t, e);
});
root.addEventListener("submit", e => { e.preventDefault(); const f = e.target.closest("[data-submit]"); if (f && actions[f.dataset.submit]) actions[f.dataset.submit](f, e); });

// A phone: opened from the QR code, or a small touch screen. It joins games; the TV hosts them.
const phoneLike = () => !!urlJoin() || matchMedia("(pointer: coarse) and (max-width: 900px)").matches;
function landing() {
  setMode("land");
  const joiner = phoneLike(); if (joiner) phoneSeen = true;
  const joinForm = `<form class="col" data-submit="joinForm"><span class="tag">${joiner ? "Join a game" : "02 · Phone"}</span>
          <label class="field"><span class="tag">Room code</span><input class="code" id="jc" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(urlJoin())}" placeholder="ABCD"></label>
          <label class="field"><span class="tag">Your name</span><input id="jn" maxlength="12" autocomplete="off" value="${esc(LS.get("guess.name") || "")}" placeholder="Name"></label>
          <button class="btn ${joiner ? "red" : ""}" type="submit">Join game <span>→</span></button><p class="err" id="jerr"></p></form>`;
  show(`<main class="${joiner ? "joiner" : ""}">
    <div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>${joiner ? "Join a game" : "A family game"}</span><span class="tools">${joiner ? "" : trackBtn() + soundBtn() + fsBtn()}${themeBtn()}</span></div>
    <div class="copy">
      <div class="intro"><h1 class="big">${joiner ? "Join<br>in" : "Name<br>it"}<i>.</i></h1>
      <p class="lede">${joiner ? "Type the code from the TV and your name. That's it." : "Logos, landmarks, animals and riddles, revealed a little at a time. Guess early, score more. One screen, everyone's phone."}</p></div>
      ${joiner ? `<div class="cols">${joinForm}</div><p class="swap"><button class="link" data-act="host" type="button">Host a game on this screen instead →</button></p>`
      : `<div class="cols">
        <div class="col"><span class="tag">01 · Big screen</span><button class="btn red" data-act="host">Host on this screen <span>→</span></button><p class="tag">Open this page on the TV, then scan the QR code</p></div>
      </div>`}
    </div>
    <figure class="art"><canvas id="art"></canvas><figcaption><span class="tag">Fig. 01 · Golden angle</span><span class="tag" id="artcap">θ 137.508°</span></figcaption></figure>
  </main>`);
  startArt($("#art"));
  if (!phoneSeen) { Sound.play(); Sound.duck(false); } // music from the first screen; it waits for the first tap if the browser blocks autoplay
  if (urlJoin()) setTimeout(() => $("#jn")?.focus(), 50);
}

/* ---- landing animation: a sunflower of dots (golden-angle spiral) that slowly drifts,
   with yellow ripples travelling outward. Organic, calm, and a little hypnotic. ---- */
let artRAF = 0;
function startArt(cv) {
  cancelAnimationFrame(artRAF);
  if (!cv) return;
  const N = 720, GOLD = Math.PI * (3 - Math.sqrt(5)); // 137.507…°
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cap = $("#artcap"); let t0 = performance.now(), lastCap = 0;
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d); };
  let frame;
  size(); const ro = new ResizeObserver(() => requestAnimationFrame(size)); ro.observe(cv);
  frame = now => {
    if (!cv.isConnected) { ro.disconnect(); return; }
    const x = cv.getContext("2d"), W = cv.width, H = cv.height, css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--ink").trim() || "#0D0D0D", yel = css.getPropertyValue("--red").trim() || "#FFCC00";
    const E = Sound.energy(), pulse = reduce ? E.bass * .4 : E.bass; // Reduce Motion: gentler
    const t = 5200 + (now - t0) * (reduce ? .4 : 1); // Reduce Motion: same drift, slower and calmer
    const R = Math.min(W, H) * .47 * (1 + pulse * .035), cx = W / 2, cy = H / 2, c = R / Math.sqrt(N), dot = R * .0105;
    const drift = .0028 * Math.sin(t / 9000) + .0011 * Math.sin(t / 3700); // tiny change to the angle = big swirl at the edge
    const ang = GOLD + drift * (1 + pulse * 1.5), spin = t / 26000 + pulse * .02;
    x.clearRect(0, 0, W, H);
    const yellow = [];
    x.fillStyle = ink; x.beginPath();
    for (let n = 1; n <= N; n++) {
      const r = c * Math.sqrt(n), th = n * ang + spin, px = cx + r * Math.cos(th), py = cy + r * Math.sin(th);
      const wave = Math.sin(r / R * 11 - t / 650), w2 = Math.sin(th * 3 + r / R * 4 - t / 1400);
      const k = .55 + .45 * wave * .5 + .25 * w2 * .5 + .35;           // size pulse
      const s = dot * k * (.65 + .55 * r / R) * (1 + pulse * 1.1 * (1 - r / R * .5));                        // bigger toward the rim
      if (wave > .86 - E.hi * (reduce ? .25 : .5) - pulse * .1 && w2 > -.2) { yellow.push(px, py, s * 1.45); continue; }
      x.moveTo(px + s, py); x.arc(px, py, s, 0, 6.2832);
    }
    x.fill();
    x.fillStyle = yel; x.beginPath();
    for (let i = 0; i < yellow.length; i += 3) { x.moveTo(yellow[i] + yellow[i + 2], yellow[i + 1]); x.arc(yellow[i], yellow[i + 1], yellow[i + 2], 0, 6.2832); }
    x.fill();
    if (cap && now - lastCap > 120) { lastCap = now; cap.textContent = "θ " + (ang * 180 / Math.PI).toFixed(3) + "°"; }
    artRAF = requestAnimationFrame(frame);
  };
  artRAF = requestAnimationFrame(frame);
}
const $ = s => root.querySelector(s);
actions.host = () => { phoneSeen = false; startHost(); }
actions.joinForm = () => {
  const code = $("#jc").value.trim().toUpperCase(), name = $("#jn").value.trim();
  if (code.length !== 4) return ($("#jerr").textContent = "Enter the 4-letter room code.");
  if (!name) return ($("#jerr").textContent = "Pick a name.");
  LS.set("guess.name", name);
  startPlayer(code, name);
};

/* ================= IMAGE RENDERING ================= */
function loadImage(src, ms = 7000, cors = false) {
  return new Promise(res => {
    const img = new Image(); let done = false; if (cors) img.crossOrigin = "anonymous";
    const fin = ok => { if (!done) { done = true; res(ok ? img : null); } };
    img.onload = () => fin(img.naturalWidth > 0 || true);
    img.onerror = () => fin(false);
    setTimeout(() => fin(false), ms);
    img.src = src;
  });
}
function baseCanvas(it, cat) {
  if (it._base) return it._base;
  const photo = cat.type === "photo" || cat.type === "family";
  const S = photo ? 960 : 400, c = document.createElement("canvas"); c.width = c.height = S;
  const x = c.getContext("2d"); x.fillStyle = cat.type === "flag" ? "#E4E3DD" : "#fff"; x.fillRect(0, 0, S, S);
  if (photo) {
    // whole photo, letterboxed, so the final reveal never cuts anything off
    const iw = it.img.naturalWidth || 1, ih = it.img.naturalHeight || 1, r = Math.min(S / iw, S / ih), w = iw * r, h = ih * r;
    x.fillStyle = "#1A1A1A"; x.fillRect(0, 0, S, S);
    x.imageSmoothingQuality = "high"; x.drawImage(it.img, (S - w) / 2, (S - h) / 2, w, h);
    it._rect = [(S - w) / 2 / S, (S - h) / 2 / S, (S + w) / 2 / S, (S + h) / 2 / S];
    if (it.zx == null) focusPoint(it, c);
  } else if (cat.type === "emoji") {
    x.font = `${S * .62}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(it.emoji, S / 2, S / 2 + S * .04);
  } else {
    const wide = cat.type === "flag" || cat.type === "wikilogo" || !!it.page, iw = wide ? it.img.naturalWidth || 3 : 1, ih = wide ? it.img.naturalHeight || 2 : 1;
    const box = cat.type === "flag" ? S * .86 : cat.type === "wikilogo" || it.page ? S * .72 : S * .62, r = Math.min(box / iw, box / ih), w = iw * r, h = ih * r;
    x.imageSmoothingQuality = "high"; x.drawImage(it.img, (S - w) / 2, (S - h) / 2, w, h);
  }
  return (it._base = c);
}
// Start the zoom on the busiest part of the picture (most edges), nudged toward the middle.
function focusPoint(it, c) {
  it.zx = it.zy = .5;
  try {
    const N = 24, t = document.createElement("canvas"); t.width = t.height = N;
    const tx = t.getContext("2d", { willReadFrequently: true }); tx.drawImage(c, 0, 0, N, N);
    const d = tx.getImageData(0, 0, N, N).data, L = i => d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const e = new Float32Array(N * N);
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; e[i] = Math.abs(L(i + 1) - L(i - 1)) + Math.abs(L(i + N) - L(i - N)); }
    let best = -1; const [ax, ay, bx, by] = it._rect || [0, 0, 1, 1];
    const x0 = Math.max(4, Math.ceil(ax * N) + 3), x1 = Math.min(N - 4, Math.floor(bx * N) - 3), y0 = Math.max(4, Math.ceil(ay * N) + 3), y1 = Math.min(N - 4, Math.floor(by * N) - 3);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      let sum = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) sum += e[(y + dy) * N + x + dx];
      const dist = Math.hypot(x + .5 - N / 2, y + .5 - N / 2) / (N / 2); sum *= 1 - .45 * dist;
      if (sum > best) { best = sum; it.zx = (x + .5) / N; it.zy = (y + .5) / N; }
    }
  } catch { /* image without CORS: stay centred */ }
}
function drawZoom(cv, it, cat, f) {
  const x = cv.getContext("2d"), W = cv.width, b = baseCanvas(it, cat), S = b.width;
  const z = Math.pow(6, 1 - Math.min(1, f / .85)), w = S / z;
  const sx = Math.max(0, Math.min(S - w, S * (it.zx ?? .5) - w / 2)), sy = Math.max(0, Math.min(S - w, S * (it.zy ?? .5) - w / 2));
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(b, sx, sy, w, w, 0, 0, W, W);
}
function cluesHtml(it, n) {
  return `<ol class="cluebox">${it.clues.slice(0, n).map((c, i) => `<li class="${i === n - 1 ? "new" : ""}"><span>${pad2(i + 1)}</span>${esc(c)}</li>`).join("")}</ol>`;
}
function drawItem(cv, it, cat, cells) {
  const x = cv.getContext("2d"), W = cv.width, base = baseCanvas(it, cat);
  x.fillStyle = cat.type === "flag" ? "#E4E3DD" : "#fff"; x.fillRect(0, 0, W, W);
  if (!cells) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(base, 0, 0, W, W); return; }
  const s = document.createElement("canvas"); s.width = s.height = cells;
  const sx = s.getContext("2d"); sx.imageSmoothingEnabled = true; sx.imageSmoothingQuality = "high";
  // two-step downsample for a cleaner average
  const mid = document.createElement("canvas"); const m = Math.max(cells * 4, 32); mid.width = mid.height = m;
  const mx = mid.getContext("2d"); mx.imageSmoothingQuality = "high"; mx.drawImage(base, 0, 0, m, m);
  sx.drawImage(mid, 0, 0, cells, cells);
  x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0, W, W);
}

/* ================= ANSWER MATCHING ================= */
function matches(it, guess) {
  const g = norm(guess); if (!g) return false;
  for (const n of [it.name, ...(it.alt || [])]) {
    const t = norm(n); if (g === t) return true;
    const tol = t.length >= 9 ? 2 : t.length >= 5 ? 1 : 0;
    if (tol && lev(g, t) <= tol) return true;
  }
  return false;
}

/* ================= SOUND (TV only) =================
   A quiet synthesized loop (Am–F–C–G, soft plucks over a slow bass) made with Web Audio,
   so there is no audio file to load. Plays while a round is running, dips on the answer
   screen, fades out at the end. Browsers only allow sound after a tap, so the context is
   unlocked by the first click or key press on the TV. */
const Sound = (() => {
  let ctx = null, master = null, nbuf = null, an = null, bins = null, eB = 0, eH = 0, pB = 0.05, pH = 0.03, timer = 0, playing = false, step = 0, next = 0, on = LS.get("guess.sound") !== "off";
  const BASS = [110, 87.31, 130.81, 98];
  const ARP = [[440, 523.25, 659.25], [349.23, 440, 523.25], [523.25, 659.25, 783.99], [392, 493.88, 587.33]];
  const PAT = [0, -1, 1, 2, 1, -1, 2, 1];
  let want = 0; // target volume while playing
  const active = () => !navigator.userActivation || navigator.userActivation.hasBeenActive; // Chrome: no sound before the first tap or key press
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !active()) return null;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
      nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination); // keeps the louder mix from clipping
      an = ctx.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0.6; comp.connect(an); bins = new Uint8Array(an.frequencyBinCount);
      ctx.onstatechange = refresh; level(want);
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  }
  const refresh = () => { try { window.dispatchEvent(new Event("soundstate")); } catch {} };
  function tone(type, f, t, dur, vol, lp) {
    const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f; fl.type = "lowpass"; fl.frequency.value = lp;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  /* drum + synth helpers */
  function kick(t, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(46, t + 0.13);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.4);
  }
  function noise(t, dur, vol, type, freq) {
    const n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    n.buffer = nbuf; n.loop = true; fl.type = type; fl.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(fl); fl.connect(g); g.connect(master); n.start(t, Math.random()); n.stop(t + dur + 0.02);
  }
  function pad(f, t, dur, vol, cut) { // detuned saw that swells back in after each kick: the "pumping" house sound
    for (const det of [-7, 7]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      o.type = "sawtooth"; o.frequency.value = f; o.detune.value = det; fl.type = "lowpass"; fl.frequency.value = cut; fl.Q.value = 5;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.7); g.gain.setValueAtTime(vol, t + dur * 0.95); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
    }
  }
  const TRACKS = {
    calm: { name: "Calm", S: 60 / 92 / 2, len: 8, play(step, t) {
      const bar = (step >> 3) % 4, i = step & 7;
      if (i === 0 || i === 4) { const f = BASS[bar] * (i === 4 ? 2 : 1), d = i === 0 ? 1.1 : 0.5; tone("triangle", f, t, d, i === 0 ? 0.5 : 0.28, 900); tone("sine", f * 2, t, d * .7, 0.22, 1800); } // octave up so small speakers carry it
      const n = PAT[i]; if (n >= 0) tone("triangle", ARP[bar][n], t, 0.5, 0.3, 3200);
      if (i === 2 || i === 6) tone("sine", 1760, t, 0.05, 0.05, 4000); // soft tick
    } },
    // Disco: four-on-the-floor, funky octave bass, pumping filter-swept saw chords, robot arpeggio (original, in the French-house spirit)
    disco: { name: "Disco", S: 60 / 118 / 4, len: 16, play(step, t) {
      const bar = (step >> 4) % 4, i = step & 15, beat = 60 / 118;
      const root = [110, 146.83, 98, 130.81][bar], ch = [[220, 261.63, 329.63, 392], [293.66, 349.23, 440, 523.25], [196, 246.94, 293.66, 349.23], [261.63, 329.63, 392, 493.88]][bar];
      if (i % 4 === 0) kick(t, 0.8);
      if (i === 4 || i === 12) noise(t, 0.13, 0.3, "bandpass", 1800);
      if (i % 4 === 2) noise(t, 0.12, 0.13, "highpass", 8000); else if (i & 1) noise(t, 0.03, 0.045, "highpass", 9000);
      if ([0, 3, 6, 7, 10, 13, 15].includes(i)) { const f = root * ([6, 13].includes(i) ? 2 : 1); tone("sawtooth", f, t, 0.17, 0.3, 700); tone("sine", f, t, 0.2, 0.3, 400); }
      const cut = 500 + 2600 * (0.5 - 0.5 * Math.cos(step / 64 * 6.2832)); // slow filter sweep across 4 bars
      if (i % 4 === 0) ch.forEach(f => pad(f, t, beat * 0.98, 0.07, cut));
      if (i & 1) tone("square", ch[(i >> 1) % 4] * 2, t, 0.08, 0.05, 2600); // robotic 16th arpeggio
      if (i === 3 || i === 10) tone("sawtooth", ch[3] * 2, t, 0.14, 0.1, 3200); // chord stab
    } },
    // Arcade: bright chiptune, square-wave arpeggios, punchy drums
    arcade: { name: "Arcade", S: 60 / 140 / 4, len: 16, play(step, t) {
      const bar = (step >> 4) % 4, i = step & 15;
      const root = [261.63, 196, 220, 174.61][bar], ch = [[261.63, 329.63, 392], [392, 493.88, 587.33], [440, 523.25, 659.25], [349.23, 440, 523.25]][bar];
      if (i % 8 === 0) kick(t, 0.65);
      if (i === 4 || i === 12) noise(t, 0.1, 0.26, "highpass", 1500);
      if (i % 4 === 2) noise(t, 0.04, 0.09, "highpass", 8000);
      if (i % 2 === 0) { tone("square", root, t, 0.15, 0.2, 1400); tone("sine", root / 2, t, 0.15, 0.25, 400); }
      tone("square", ch[[0, 1, 2, 1, 0, 1, 2, 1, 2, 1, 0, 1, 2, 1, 0, 2][i]] * 2, t, 0.11, i % 4 === 0 ? 0.17 : 0.11, 4200);
    } },
    // Lo-fi: slow, dusty chords, soft kick and snare, a little vinyl crackle
    lofi: { name: "Lo-fi", S: 60 / 80 / 2, len: 16, play(step, t) {
      const bar = (step >> 4) % 4, i = step & 15;
      const ch = [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 349.23]][bar];
      if (i === 0) ch.forEach(f => tone("triangle", f, t, 1.6, 0.07, 1400));
      if (i === 8) ch.forEach(f => tone("sine", f * 2, t, 0.9, 0.03, 2000));
      if (i === 0 || i === 10) kick(t, 0.4);
      if (i === 4 || i === 12) noise(t, 0.14, 0.14, "bandpass", 1500);
      if (i & 1) noise(t, 0.03, 0.025, "highpass", 7000);
      if (i === 0) tone("sine", ch[0] / 2, t, 1.2, 0.3, 300);
      if (i === 8) tone("sine", ch[2] / 2, t, 0.8, 0.22, 300);
      if (i % 5 === 0) noise(t, 0.02, 0.012, "highpass", 5000); // vinyl crackle
    } },
    // Jazz: walking bass on every beat, light comping and brushed hi-hat
    jazz: { name: "Jazz", S: 60 / 118 / 2, len: 16, play(step, t) {
      const bar = (step >> 4) % 4, i = step & 15;
      const root = [146.83, 196, 130.81, 220][bar], ch = [[293.66, 349.23, 440, 523.25], [246.94, 349.23, 392, 466.16], [261.63, 329.63, 392, 493.88], [277.18, 329.63, 392, 440]][bar];
      if (i % 2 === 0) { const w = [1, 1.25, 1.5, 1.68][(i >> 1) & 3]; tone("triangle", root * w, t, 0.3, 0.22, 900); }
      if (i === 6 || i === 10) ch.forEach(f => tone("sine", f, t, 0.35, 0.05, 2600)); // comping stabs
      if (i & 1) noise(t, 0.04, 0.035, "highpass", 8000); // brushed hi-hat
      if (i === 0) kick(t, 0.25);
      if (i % 4 === 2) tone("sine", 3000, t, 0.06, 0.02, 4000); // ride tick
    } },
  };
  const ORDER = ["calm", "disco", "arcade", "lofi", "jazz"];
  let cur = LS.get("guess.track"); if (!TRACKS[cur]) cur = "calm";
  function schedule() {
    ensure(); // keeps trying to start or resume until the browser allows it
    if (!ctx || ctx.state !== "running") { next = 0; return; }
    if (!next || next < ctx.currentTime - 0.2) next = ctx.currentTime + 0.05; // tab was throttled: don't play catch-up
    while (next < ctx.currentTime + 0.7) { const T = TRACKS[cur]; T.play(step, next); next += T.S; step++; }
  }
  const level = v => { want = v; if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.25); };
  const api = {
    // Loudness of the music right now (0..1): bass drives the pulse, highs drive the sparkle. All zero when silent.
    energy() {
      let b = 0, h = 0;
      if (an && ctx.state === "running" && playing) {
        an.getByteFrequencyData(bins);
        for (let i = 1; i <= 6; i++) b += bins[i]; for (let i = 8; i < 72; i++) h += bins[i];
        b /= 6 * 255; h /= 64 * 255; pB = Math.max(b, pB * 0.997, 0.05); pH = Math.max(h, pH * 0.997, 0.03); // auto-level: react to the beat, not the loudness
        b = Math.min(1, Math.max(0, (b / pB - 0.35) / 0.65)); h = Math.min(1, Math.max(0, (h / pH - 0.3) / 0.7));
      }
      eB += (b - eB) * (b > eB ? 0.6 : 0.12); eH += (h - eH) * (h > eH ? 0.6 : 0.15); // quick attack, slow release
      return { bass: eB, hi: eH };
    },
    get on() { return on; },
    get track() { return TRACKS[cur].name; },
    nextTrack() { cur = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]; LS.set("guess.track", cur); step = 0; next = 0; return TRACKS[cur].name; },
    get blocked() { return on && playing && (!ctx || ctx.state !== "running"); },
    unlock() { if (on) { ensure(); setTimeout(refresh, 400); } },
    play() { // start (or resume) the loop at full level
      if (!on) return; playing = true; level(1); ensure();
      if (!timer) timer = setInterval(schedule, 120); schedule(); refresh();
    },
    duck(d) { if (playing) level(d ? 0.3 : 1); },
    stop() { // fade out, then stop the scheduler
      if (!playing) return; playing = false; level(0);
      setTimeout(() => { if (!playing) { clearInterval(timer); timer = 0; next = 0; } }, 1200);
    },
    toggle() { on = !on; LS.set("guess.sound", on ? "on" : "off"); if (on) ensure(); else api.stop(); return on; },
  };
  ["pointerdown", "pointerup", "click", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, () => api.unlock(), { passive: true, capture: true }));
  return api;
})();
const trackBtn = () => `<button class="theme trk" data-act="track" type="button" title="Change the music (N)">♪ ${Sound.track}</button>`;
actions.track = () => { Sound.nextTrack(); document.querySelectorAll(".trk").forEach(b => { b.textContent = "♪ " + Sound.track; }); if (!Sound.on) actions.sound(); };
const soundLabel = () => !Sound.on ? "Sound off" : Sound.blocked ? "Click for sound" : "Sound on";
window.addEventListener("soundstate", () => document.querySelectorAll(".snd").forEach(b => { b.lastChild.textContent = soundLabel(); b.classList.toggle("wait", Sound.blocked); }));
const soundBtn = () => `<button class="theme snd ${Sound.on ? "" : "off"}${Sound.blocked ? " wait" : ""}" data-act="sound" type="button"><i></i>${soundLabel()}</button>`;
actions.sound = () => {
  if (Sound.blocked) { Sound.unlock(); Sound.play(); return; } // the button is asking for the first click: start the music, don't switch it off
  Sound.toggle();
  document.querySelectorAll(".snd").forEach(b => { b.lastChild.textContent = soundLabel(); b.classList.toggle("off", !Sound.on); });
  if (Sound.on && !phoneSeen && H.phase !== "final") { Sound.play(); Sound.duck(!!H.peer && H.phase === "reveal"); }
};

/* ================= HOST (TV) ================= */
const H = { family: [], code: "", peer: null, players: new Map(), phase: "lobby", settings: { cat: "logos", rounds: 10, mode: "choice" }, deck: [], qi: -1, q: null, qStart: 0, cat: null, endT: null, nextT: null, raf: 0 };
const cat = () => CATS.find(c => c.id === H.settings.cat) || CATS[0];
const vip = () => [...H.players.values()].find(p => p.online);
const online = () => [...H.players.values()].filter(p => p.online);
const board = () => [...H.players.values()].sort((a, b) => b.score - a.score);
const joinUrl = () => `${location.origin}${location.pathname}?join=${H.code}`;

function startHost() {
  setMode("tv");
  show(`<main><div class="loading"><span class="tag">Opening a room</span><div class="big">…</div></div></main>`);
  if (typeof Peer === "undefined" && typeof mqtt === "undefined") return show(`<main><p class="err">Could not load the connection libraries. Check the internet connection and reload.</p></main>`);
  H.code = randCode(); H.ready = false;
  try { H.peer && H.peer.destroy(); } catch {}
  if (typeof Peer === "undefined") { H.peer = { destroy() {}, reconnect() {} }; hostMQ(); return; }
  const peer = H.peer = new Peer(PREFIX + H.code, { config: ICE });
  hostMQ();
  peer.on("open", hostReady);
  peer.on("error", err => {
    if (err.type === "unavailable-id") return startHost();
    clearTimeout(H.errT); H.errT = setTimeout(() => { if (!H.ready && H.peer === peer) show(`<main><p class="err">Connection problem: ${esc(err.type)}. Reload the page to try again.</p></main>`); }, 7000);
  });
  peer.on("disconnected", () => { try { peer.reconnect(); } catch {} });
  peer.on("connection", c => {
    c.on("data", m => onClientMsg(c, m));
    c.on("close", () => onClientClose(c));
    c.on("error", () => onClientClose(c));
  });
}
/* ---- Second route for messages: public MQTT brokers over secure websockets (works on mobile data, VPNs, guest Wi-Fi).
   The TV listens on every broker; a phone uses the first one that connects. Direct WebRTC is still tried too, whichever answers first wins. ---- */
const MQ = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
const mqTopic = (code, kind, pid) => `${PREFIX}${code}/${kind}${pid ? "/" + pid : ""}`;
const rid = () => Math.random().toString(36).slice(2, 8);
function stopHostMQ() { (H.mq || []).forEach(c => { try { c.end(true); } catch {} }); H.mq = []; H.mconns = new Map(); }
function hostMQ() {
  stopHostMQ(); if (typeof mqtt === "undefined") return;
  const code = H.code;
  MQ.forEach((url, bi) => {
    let c; try { c = mqtt.connect(url, { clientId: "gh" + code + rid(), reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 20 }); } catch { return; }
    H.mq[bi] = c;
    c.on("connect", () => { c.subscribe(mqTopic(code, "up"), { qos: 1 }); hostReady(); });
    c.on("error", () => {});
    c.on("message", (t, buf) => {
      let d; try { d = JSON.parse(buf.toString()); } catch { return; }
      if (!d || !d.pid || H.code !== code) return;
      let conn = H.mconns.get(d.pid);
      if (!conn) { conn = { mq: true, pid: d.pid, open: true, via: bi, send: m => { const b = H.mq[conn.via]; if (b && b.connected) b.publish(mqTopic(code, "dn", d.pid), JSON.stringify({ m }), { qos: 1 }); } }; H.mconns.set(d.pid, conn); }
      if (d.gone) { if (conn.via === bi) { conn.open = false; onClientClose(conn); } return; }
      conn.via = bi; conn.open = true; // answer on the broker the phone is using
      if (d.m) onClientMsg(conn, d.m);
    });
  });
}
function hostReady() { if (H.ready || !H.peer) return; H.ready = true; H.phase = "lobby"; renderLobby(); }
const send = (p, m) => { try { p.conn && p.conn.open && p.conn.send(m); } catch {} };
const lobbyMsg = p => ({ t: "lobby", fam: H.family.length, vip: vip() === p, vipName: vip()?.name || "", players: online().map(x => x.name), settings: H.settings, cats: CATS.map(c => ({ id: c.id, name: c.name })) });
function broadcastLobby() { online().forEach(p => send(p, lobbyMsg(p))); }
function revealMsg(p) {
  const b = board(); return { t: "reveal", answer: H.q.item.name, got: p.got, pts: p.pts, score: p.score, rank: b.indexOf(p) + 1, of: b.length, last: H.qi === H.deck.length - 1, vip: vip() === p };
}
function finalMsg(p) { const b = board(); return { t: "final", rank: b.indexOf(p) + 1, board: b.map(x => ({ name: x.name, score: x.score })), vip: vip() === p }; }
function qMsg(p) {
  const q = H.q; return { t: "q", n: H.qi + 1, total: H.deck.length, mode: H.settings.mode, options: q.options, secs: SECS, left: Math.max(0, SECS - (Date.now() - H.qStart) / 1000), done: isDone(p), got: p.got, choice: p.choice ?? null };
}
function sendState(p) {
  if (H.phase === "lobby") send(p, lobbyMsg(p));
  else if (H.phase === "loading") send(p, { t: "loading" });
  else if (H.phase === "question") send(p, qMsg(p));
  else if (H.phase === "reveal") send(p, revealMsg(p));
  else if (H.phase === "final") send(p, finalMsg(p));
}
function onClientMsg(conn, m) {
  if (!m || typeof m !== "object") return;
  if (m.t === "hello") {
    const pid = String(m.pid || "").slice(0, 40), name = String(m.name || "Player").trim().slice(0, 12) || "Player";
    if (!pid) return;
    let p = H.players.get(pid);
    if (!p) { if (H.phase !== "lobby" && H.phase !== "final") { /* late joiner: allowed, joins with 0 */ } p = { pid, name, score: 0, pts: 0, got: false, tries: 0, choice: null }; H.players.set(pid, p); }
    const was = vip();
    p.name = name; p.conn = conn; p.online = true; conn._pid = pid;
    sendState(p); syncVip(was, p);
    if (H.phase === "lobby") { broadcastLobby(); renderLobby(); }
    else if (H.phase === "question") updateAnswered();
    return;
  }
  const p = H.players.get(conn._pid); if (!p) return;
  if (m.t === "leave") return dropPlayer(p); // the phone closed the page or tapped Leave: don't wait for the connection to time out
  if (m.t === "answer") onAnswer(p, m);
  else if (p === vip()) {
    if (m.t === "settings" && H.phase === "lobby") setSetting(m.k, m.v);
    else if (m.t === "start" && H.phase === "lobby") beginGame();
    else if (m.t === "next" && H.phase === "reveal") { clearTimeout(H.nextT); nextQuestion(); }
    else if (m.t === "again" && H.phase === "final") toLobby();
  }
}
function onClientClose(conn) {
  const p = H.players.get(conn._pid); if (!p || p.conn !== conn) return;
  dropPlayer(p);
}
function dropPlayer(p) {
  if (!p.online) return;
  const was = vip();
  p.online = false; syncVip(was);
  if (H.phase === "lobby") { broadcastLobby(); renderLobby(); }
  else if (H.phase === "question") { updateAnswered(); maybeEndRound(); }
}
// The first phone still connected is the host. If that changes on a scores screen, refresh the phones so the right one gets the Next / Play again button.
function syncVip(was, skip) { if (vip() !== was && (H.phase === "reveal" || H.phase === "final")) online().forEach(p => p !== skip && sendState(p)); }
function setSetting(k, v) {
  const s = H.settings;
  if (k === "cat" && CATS.some(c => c.id === v)) s.cat = v;
  if (k === "rounds" && [5, 10, 15].includes(+v)) s.rounds = +v;
  if (k === "mode" && ["choice", "type"].includes(v)) s.mode = v;
  broadcastLobby(); renderLobby();
}
actions.hset = d => setSetting(d.k, d.v);
actions.hstart = () => H.phase === "lobby" && beginGame();
actions.hnext = () => { if (H.phase === "reveal") { clearTimeout(H.nextT); nextQuestion(); } };
actions.hagain = () => toLobby();
document.addEventListener("keydown", e => {
  if ((e.key === "d" || e.key === "D") && e.target.tagName !== "INPUT") return actions.theme();
  if ((e.key === "n" || e.key === "N") && e.target.tagName !== "INPUT" && !phoneSeen) return actions.track();
  if ((e.key === "m" || e.key === "M") && e.target.tagName !== "INPUT" && !phoneSeen) return actions.sound();
  if ((e.key === "f" || e.key === "F") && e.target.tagName !== "INPUT" && fsOK() && !document.body.classList.contains("phone")) return toggleFS();
  if (e.key !== "Enter" || e.target.tagName === "INPUT" || e.target.tagName === "BUTTON") return;
  if (document.body.classList.contains("land")) return phoneLike() ? undefined : actions.host();
  if (!H.peer) return;
  if (H.phase === "lobby") { if (!online().length) return flashHint("Scan the code first · at least one phone needs to join"); beginGame(); } else if (H.phase === "reveal") actions.hnext(); else if (H.phase === "final") toLobby();
});

function renderLobby() {
  cancelAnimationFrame(H.raf); Sound.play(); Sound.duck(false);
  const qr = qrcode(0, "M"); qr.addData(joinUrl()); qr.make();
  const ps = online(), c = cat(), s = H.settings, v = vip();
  show(`<main class="lobby">
    <div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>Room ${H.code}</span><span>${ps.length} player${ps.length === 1 ? "" : "s"}</span><span class="tools">${trackBtn()}${soundBtn()}${fsBtn()}${themeBtn()}</span></div>
    <div class="body">
      <div class="left">
        <div><h1 class="big">Join<br>in<i>.</i></h1>
          ${ps.length ? `<ol class="players">${ps.map((p, i) => `<li><span>${pad2(i + 1)}</span>${esc(p.name)}${p === v ? "<em>Host</em>" : ""}</li>`).join("")}</ol>` : `<p class="empty">Scan the code with your phone camera.</p>`}
        </div>
        <div style="display:flex;flex-direction:column;gap:.9rem">
          <div class="opts-row"><span class="tag">Category</span></div>
          <div class="cats">${CATS.map(x => `<button class="chip ${x.id === s.cat ? "on" : ""}" data-act="hset" data-k="cat" data-v="${x.id}">${esc(x.name)}</button>`).join("")}</div>
          ${s.cat === "family" ? `<div class="opts-row"><span class="tag">Photos</span><label class="chip" style="cursor:pointer">Choose photos<input type="file" id="fam" accept="image/*" multiple hidden></label><span class="tag">${H.family.length ? H.family.length + " ready" : "Name each file after who's in it, e.g. Grandma.jpg"}</span></div>` : ""}
          <div class="opts-row"><span class="tag">Rounds</span>${[5, 10, 15].map(n => `<button class="chip ${n === s.rounds ? "on" : ""}" data-act="hset" data-k="rounds" data-v="${n}">${n}</button>`).join("")}
            <span class="tag" style="margin-left:1.2rem">Answers</span>${[["choice", "Pick"], ["type", "Type"]].map(([k, l]) => `<button class="chip ${k === s.mode ? "on" : ""}" data-act="hset" data-k="mode" data-v="${k}">${l}</button>`).join("")}</div>
        </div>
      </div>
      <div class="right">
        <div class="qrbox">${qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true })}</div>
        <div class="joinline"><div><small>Room code</small><div class="code">${H.code}</div></div></div>
        <p class="tag" style="line-height:1.5">${esc(location.host + location.pathname.replace(/index\.html$/, ""))}</p>
        <p class="tag" style="line-height:1.5">Phones: same Wi-Fi as this screen</p>
      </div>
    </div>
    <div class="foot"><span class="hint">${ps.length ? (v ? esc(v.name) + " can start from their phone" : "") : "Waiting for players"} · or press Enter</span>
      <button class="btn red" data-act="hstart" ${ps.length && (c.type !== "family" || H.family.length) ? "" : "disabled"}>Start · ${esc(c.name)} <span>→</span></button></div>
  </main>`);
}

async function beginGame() {
  if (!online().length) return;
  if (cat().type === "family" && !H.family.length) return;
  H.phase = "loading"; broadcastAll({ t: "loading" });
  const c = H.cat = cat();
  show(`<main class="tvq"><div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>Room ${H.code}</span><span>${esc(c.name)}</span></div><div class="loading"><span class="tag">Getting pictures ready</span><div class="big">…</div></div></main>`);
  if (c.type === "family") c.items = H.family;
  let pool = shuffle(c.items);
  const dup = new Set(); pool = pool.filter(i => !dup.has(i.name) && dup.add(i.name));
  // No repeats until a category is used up: items played in earlier games go to the back of the line.
  const memKey = "guess.seen." + c.id, remembered = new Set(c.type === "family" ? [] : (() => { try { return JSON.parse(LS.get(memKey) || "[]"); } catch { return []; } })());
  pool = [...pool.filter(i => !remembered.has(i.name)), ...pool.filter(i => remembered.has(i.name))];
  const cand = pool.slice(0, Math.min(pool.length, H.settings.rounds * 2 + 4));
  const loaded = await Promise.all(cand.map(async it => {
    if (c.type === "emoji" || c.type === "clues") return it;
    let srcs = c.type === "family" ? [it.src] : c.type === "photo" || c.type === "wikilogo" ? (it.src ? [it.src] : await wikiSrc(it.page)) : it.page ? await wikiSrc(it.page) : [itemSrc(c, it)];
    for (const u of srcs) { const img = (c.type === "photo" && await loadImage(u, 9000, true)) || await loadImage(u, 9000); if (img) { it.img = img; it._base = null; it.zx = it.zy = undefined; return it; } }
    return null;
  }));
  const good = loaded.filter(Boolean).slice(0, H.settings.rounds);
  if (c.type !== "family") { // remember what was played; when we had to reuse old items, a fresh cycle begins
    const usedOld = good.some(i => remembered.has(i.name)), names = good.map(i => i.name);
    LS.set(memKey, JSON.stringify(usedOld ? names : [...remembered, ...names]));
  }
  if (H.phase !== "loading") return; // the room was closed or reset while pictures were loading
  if (good.length < (c.type === "family" ? 1 : 3)) { toLobby(); flashHint(`Couldn't load pictures for ${c.name} · check the internet or pick another category`); return; }
  const names = [...new Set(c.items.map(i => i.name))];
  H.deck = good.map(item => ({ item, options: shuffle([item.name, ...shuffle(names.filter(n => n !== item.name)).slice(0, 3)]) }));
  H.players.forEach(p => { p.score = 0; p.pts = 0; });
  H.qi = -1; nextQuestion();
}
function toLobby() {
  clearTimeout(H.endT); clearTimeout(H.nextT);
  H.phase = "lobby"; H.deck = []; H.qi = -1;
  H.players.forEach((p, pid) => { if (!p.online) H.players.delete(pid); else { p.score = 0; p.pts = 0; p.got = false; p.choice = null; } }); // people who left don't carry into the next game
  broadcastLobby(); renderLobby();
}
function broadcastAll(m) { online().forEach(p => send(p, m)); }
const isDone = p => p.got || (H.settings.mode === "choice" && p.choice != null);

function nextQuestion() {
  clearTimeout(H.nextT);
  H.qi++;
  if (H.qi >= H.deck.length) return finish();
  H.q = H.deck[H.qi]; H.phase = "question"; H.qStart = Date.now(); Sound.play(); Sound.duck(false);
  H.players.forEach(p => { p.got = false; p.pts = 0; p.tries = 0; p.choice = null; });
  online().forEach(p => send(p, qMsg(p)));
  renderQuestion();
  clearTimeout(H.endT); H.endT = setTimeout(endRound, SECS * 1000 + 300);
}
function onAnswer(p, m) {
  if (H.phase !== "question" || !p.online || isDone(p)) return;
  const mode = H.settings.mode, it = H.q.item; let ok = false;
  if (mode === "choice") { const i = m.i | 0; if (i < 0 || i > 3) return; p.choice = i; ok = H.q.options[i] === it.name; }
  else { if (++p.tries > 12) return; ok = matches(it, m.text); }
  if (ok) { const f = Math.max(0, 1 - (Date.now() - H.qStart) / (SECS * 1000)); p.got = true; p.pts = Math.max(100, Math.round(1000 * f)); }
  send(p, { t: "ack", ok, done: isDone(p), choice: p.choice });
  updateAnswered(); maybeEndRound();
}
function maybeEndRound() { if (H.phase === "question" && online().length && online().every(isDone)) { clearTimeout(H.endT); setTimeout(endRound, 600); } }
function endRound() {
  if (H.phase !== "question") return;
  clearTimeout(H.endT); H.phase = "reveal"; Sound.duck(true);
  H.players.forEach(p => { p.score += p.pts; });
  online().forEach(p => send(p, revealMsg(p)));
  renderReveal();
  H.nextT = setTimeout(nextQuestion, REVEAL_MS);
}
function finish() {
  H.phase = "final"; Sound.stop(); online().forEach(p => send(p, finalMsg(p))); renderFinal();
}

const famName = f => (f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s*\(\d+\)$/, "").replace(/\s*\d+$/, "").trim()) || "Photo";
root.addEventListener("change", e => {
  if (e.target.id !== "fam") return;
  H.family = [...e.target.files].filter(f => f.type.startsWith("image/")).slice(0, 60).map(f => ({ name: famName(f), alt: [], src: URL.createObjectURL(f) }));
  broadcastLobby(); renderLobby();
});
function flashHint(txt) {
  const h = document.querySelector(".foot .hint"); if (!h) return;
  const old = h.textContent; h.textContent = txt; h.style.color = "var(--red-text)";
  clearTimeout(flashHint.t); flashHint.t = setTimeout(() => { h.textContent = old; h.style.color = ""; }, 2600);
}
/* ---- TV views ---- */
function topbar() { return `<div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>Room ${H.code}</span><span>${esc(H.cat.name)}</span><span class="tools">${trackBtn()}${soundBtn()}${fsBtn()}${themeBtn()}</span></div>`; }
function renderQuestion() {
  const q = H.q, typed = H.settings.mode === "type";
  show(`<main class="tvq">${topbar()}<div class="body">
    <aside>
      <div class="count"><b>${pad2(H.qi + 1)}</b><span>/ ${pad2(H.deck.length)}</span></div>
      ${typed ? `<p class="typed">Type your guess on your phone.<br><span class="red">Sooner is worth more.</span></p>`
        : `<ol class="opts">${q.options.map((o, i) => `<li><span>${LETTERS[i]}</span>${esc(o)}</li>`).join("")}</ol>`}
      <div class="spacer"></div>
      <div class="status"><span class="tag">Answered</span><b id="ans">0/${online().length}</b></div>
      <div class="timer"><i id="bar"></i></div>
    </aside>
    ${H.cat.type === "clues" ? `<div class="stage clues" id="cl"></div>` : `<div class="stage"><canvas id="cv" width="900" height="900"></canvas></div>`}</div></main>`);
  const cv = $("#cv"), cl = $("#cl"), bar = $("#bar"), t = H.cat.type; let last = -1;
  const loop = () => {
    if (H.phase !== "question") return;
    const f = Math.min(1, (Date.now() - H.qStart) / (SECS * 1000));
    if (t === "clues") { const n = Math.min(5, Math.floor(f * 5) + 1); if (n !== last) { last = n; cl.innerHTML = cluesHtml(H.q.item, n); } }
    else if (t === "photo" || t === "family") drawZoom(cv, H.q.item, H.cat, f);
    else { const st = Math.min(STAGES.length - 1, Math.floor(f * STAGES.length));
      if (st !== last) { last = st; drawItem(cv, H.q.item, H.cat, STAGES[st]); } }
    bar.style.transform = `scaleX(${1 - f})`;
    H.raf = requestAnimationFrame(loop);
  };
  cancelAnimationFrame(H.raf); loop();
}
function updateAnswered() { const a = $("#ans"); if (a && H.phase === "question") a.textContent = `${online().filter(isDone).length}/${online().length}`; }
function rows(list, max, showPts) {
  return list.map((p, i) => `<div class="row ${i === 0 && p.score > 0 ? "first" : ""}"><span class="n">${pad2(i + 1)}</span><span>${esc(p.name)}</span>
    <div class="bar"><i style="width:${max ? Math.round(p.score / max * 100) : 0}%"></i></div><span class="sc">${p.score}${showPts ? "" : ""}</span></div>`).join("");
}
function renderReveal() {
  cancelAnimationFrame(H.raf);
  const b = board(), max = Math.max(1, ...b.map(p => p.score)), last = H.qi === H.deck.length - 1;
  show(`<main class="tvq reveal">${topbar()}<div class="body">
    <aside>
      <div class="count"><b>${pad2(H.qi + 1)}</b><span>/ ${pad2(H.deck.length)}</span></div>
      <div><span class="tag">It was</span><div class="big name">${esc(H.q.item.name)}<i class="red">.</i></div></div>
      ${H.cat.type === "photo" ? `<p class="tag">Photo · Wikimedia Commons</p>` : ""}
      <div class="spacer"></div>
      <button class="btn ${last ? "red" : ""}" data-act="hnext">${last ? "Final scores" : "Next"} <span>→</span></button>
    </aside>
    <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:2.4rem;min-height:0">
      ${H.cat.type === "clues" ? `<div class="stage clues small">${cluesHtml(H.q.item, 5)}</div>`
        : H.cat.type === "photo" || H.cat.type === "family" ? `<div class="stage"><img class="revimg" src="${esc(H.q.item.img.src)}" alt=""></div>`
        : `<div class="stage"><canvas id="cv" width="900" height="900"></canvas></div>`}
      <div class="board" style="align-self:start;overflow:hidden">${b.map((p, i) => `<div class="row ${i === 0 && p.score > 0 ? "first" : ""}" style="grid-template-columns:2rem 1fr 5.5rem 4rem"><span class="n">${pad2(i + 1)}</span><span>${esc(p.name)}</span><span class="pts ${p.got ? "plus" : ""}">${p.got ? "+" + p.pts : "—"}</span><span class="sc">${p.score}</span></div>`).join("")}</div>
    </div></div></main>`);
  if ($("#cv")) drawItem($("#cv"), H.q.item, H.cat, 0);
}
function renderFinal() {
  cancelAnimationFrame(H.raf);
  const b = board(), max = Math.max(1, ...b.map(p => p.score)), w = b[0];
  const tie = b.length > 1 && b[1].score === w.score;
  show(`<main class="final">${topbar()}<div class="body">
    <div style="display:flex;flex-direction:column;justify-content:space-between;min-height:0">
      <div><span class="tag">${tie ? "Tied at the top" : "Winner"}</span><div class="big win">${esc(w ? w.name : "")}<i class="red">.</i></div>
        <p class="win-sub"><b>${w ? w.score : 0}</b> points over ${H.deck.length} rounds</p></div>
      <div style="display:flex;gap:.8rem"><button class="btn red" data-act="hagain">Play again <span>→</span></button><button class="btn ghost" data-act="home">Back to start <span>←</span></button></div>
    </div>
    <div class="board" style="align-self:start">${rows(b, max)}</div></div></main>`);
}

/* ================= PLAYER (PHONE) ================= */
const P = { peer: null, conn: null, code: "", name: "", pid: LS.get("guess.pid") || (Math.random().toString(36).slice(2) + Date.now().toString(36)), gotFirst: false, retry: 0, view: null, st: {}, tick: 0, closed: false };
LS.set("guess.pid", P.pid);
const banner = txt => { let b = document.getElementById("bn"); if (!txt) return b && b.remove(); if (!b) { b = document.createElement("div"); b.id = "bn"; b.className = "banner"; document.body.appendChild(b); } b.textContent = txt; };

function startPlayer(code, name) {
  setMode("phone"); phoneSeen = true; Sound.stop(); P.code = code; P.name = name; P.gotFirst = false; P.closed = false;
  show(`<main><div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>${code}</span></div><div class="grow"><h2>Joining<span class="red">.</span></h2></div></main>`);
  if (typeof Peer === "undefined" && typeof mqtt === "undefined") return show(`<main><p class="err">Couldn't load the connection libraries. Check your signal and reload.</p></main>`);
  stopPlayerMQ(); P.via = null; clearTimeout(P.noRoomT);
  playerMQ();
  if (typeof Peer === "undefined") { P.peer = { destroy() {}, reconnect() {} }; return; }
  const peer = P.peer = new Peer({ config: ICE });
  P.tries = 0; clearTimeout(P.stuckT); P.stuckT = setTimeout(() => { if (!P.gotFirst && !P.closed) stuck(); }, 22000); // nothing heard from the TV: say so instead of hanging
  peer.on("open", connect);
  peer.on("error", err => {
    if (err.type === "peer-unavailable") {
      if (!P.gotFirst) { // give the other route a few seconds before deciding the room doesn't exist
        clearTimeout(P.noRoomT); P.noRoomT = setTimeout(() => { if (P.gotFirst || P.closed) return; stopPlayerMQ(); clearTimeout(P.stuckT); banner(""); landing(); setTimeout(() => { const e = $("#jerr"); if (e) e.textContent = "No room with that code. Check the TV."; }, 0); }, 8000);
        return;
      }
      setTimeout(connect, 2000);
    } else if (err.type === "network" || err.type === "server-error" || err.type === "socket-error") setTimeout(() => { try { peer.reconnect(); } catch {} }, 2000);
  });
  peer.on("disconnected", () => { try { peer.reconnect(); } catch {} });
}
function connect() {
  if (P.closed) return;
  const c = P.conn = P.peer.connect(PREFIX + P.code, { reliable: true });
  clearTimeout(P.tryT); P.tryT = setTimeout(() => { if (!P.gotFirst && !P.closed && P.conn === c) { try { c.close(); } catch {} if (++P.tries < 3) connect(); } }, 7000); // a stalled attempt often works on the second go
  c.on("open", () => { banner(""); c.send({ t: "hello", pid: P.pid, name: P.name }); });
  c.on("data", m => { P.via = "rtc"; onHost(m); });
  c.on("close", () => { if (P.closed) return; banner("Reconnecting…"); setTimeout(connect, 2000); });
  c.on("error", () => {});
}
function stopPlayerMQ() { clearTimeout(P.mqT); try { P.mqc && P.mqc.end(true); } catch {} P.mqc = null; }
function playerMQ() {
  if (typeof mqtt === "undefined") return;
  const code = P.code, up = mqTopic(code, "up"), dn = mqTopic(code, "dn", P.pid);
  const attempt = i => {
    if (P.closed || P.code !== code) return;
    let c; try { c = mqtt.connect(MQ[i], { clientId: "gp" + rid() + rid(), reconnectPeriod: 3000, connectTimeout: 6000, keepalive: 15, will: { topic: up, payload: JSON.stringify({ pid: P.pid, gone: 1 }), qos: 1 } }); } catch { return; }
    P.mqc = c;
    c.on("error", () => {});
    c.on("connect", () => { c.subscribe(dn, { qos: 1 }, () => c.publish(up, JSON.stringify({ pid: P.pid, m: { t: "hello", pid: P.pid, name: P.name } }), { qos: 1 })); });
    c.on("message", (t, buf) => { let d; try { d = JSON.parse(buf.toString()); } catch { return; } if (d && d.m) { P.via = "mq"; onHost(d.m); } });
    P.mqT = setTimeout(() => { if (!c.connected && i + 1 < MQ.length && P.mqc === c) { try { c.end(true); } catch {} attempt(i + 1); } }, 6500); // this broker is unreachable: try the next
  };
  attempt(0);
}
function stuck() {
  banner("");
  show(`<main>${phoneTop()}<div class="grow"><span class="tag">Room ${esc(P.code)}</span><h2>Can't reach<br>the TV<span class="red">.</span></h2>
    <p class="lede" style="font-size:1.05rem;line-height:1.35;font-weight:500">Check this phone's connection and the room code, then try again. If it keeps failing, try the <b>same Wi-Fi as the TV</b> and turn off any VPN.</p>
    <div style="flex:1"></div><button class="btn red" data-act="retry">Try again <span>→</span></button><button class="btn ghost" data-act="home">Back to start <span>←</span></button></div></main>`);
}
actions.retry = () => { stopPlayerMQ(); try { P.conn && P.conn.close(); } catch {} try { P.peer && P.peer.destroy(); } catch {} startPlayer(P.code, P.name); };
// Tell the TV straight away when this phone leaves, on both routes, so the game doesn't wait on it.
function sendLeave() {
  const m = { t: "leave" };
  try { if (P.mqc && P.mqc.connected) P.mqc.publish(mqTopic(P.code, "up"), JSON.stringify({ pid: P.pid, m }), { qos: 0 }); } catch {}
  try { if (P.conn && P.conn.open) P.conn.send(m); } catch {}
}
window.addEventListener("pagehide", () => { if (P.peer && !P.closed && P.gotFirst) sendLeave(); });
const psend = m => {
  try {
    if (P.via === "mq" || (!P.via && !(P.conn && P.conn.open))) { if (P.mqc && P.mqc.connected) return P.mqc.publish(mqTopic(P.code, "up"), JSON.stringify({ pid: P.pid, m }), { qos: 1 }); }
    if (P.conn && P.conn.open) P.conn.send(m);
  } catch {}
};
const phoneTop = (right = "") => `<div class="top"><button class="mark" data-act="home" type="button" title="Back to start">Guess<i>.</i></button><span>${esc(P.name)}</span><span>${right || P.code}</span>${themeBtn()}</div>`;

function onHost(m) {
  P.gotFirst = true; clearInterval(P.tick); clearTimeout(P.stuckT); clearTimeout(P.tryT); clearTimeout(P.noRoomT);
  if (m.t === "bye") { P.closed = true; stopPlayerMQ(); banner(""); try { P.peer.destroy(); } catch {} return show(`<main>${phoneTop()}<div class="grow"><span class="tag">Room ${esc(P.code)}</span><h2>Game<br>ended<span class="red">.</span></h2><p class="tag">The big screen went back to the start</p><div style="flex:1"></div><button class="btn red" data-act="home">Back to start <span>←</span></button></div></main>`); }
  if (m.t === "lobby") return pLobby(m);
  if (m.t === "loading") return show(`<main>${phoneTop()}<div class="grow"><h2>Get<br>ready<span class="red">.</span></h2><p class="tag">Loading pictures</p></div></main>`);
  if (m.t === "q") return pQuestion(m);
  if (m.t === "ack") return pAck(m);
  if (m.t === "reveal") return pReveal(m);
  if (m.t === "final") return pFinal(m);
}
function pLobby(m) {
  if (P.lobbyAt > Date.now()) P.lobbyAt = Date.now(); // just came back from Play again
  P.st = m;
  const s = m.settings;
  show(`<main>${phoneTop()}<div class="grow">
    <h2>${m.vip ? "You're<br>the host" : "You're<br>in"}<span class="red">.</span></h2>
    <ul class="list">${m.players.map((n, i) => `<li><span>${pad2(i + 1)}</span>${esc(n)}${n === m.vipName ? "<em>Host</em>" : ""}</li>`).join("")}</ul>
    ${m.vip ? `<div class="settings">
      <span class="tag">Category</span><div class="cats">${m.cats.map(c => `<button class="chip ${c.id === s.cat ? "on" : ""}" data-act="pset" data-k="cat" data-v="${c.id}">${esc(c.name)}</button>`).join("")}</div>
      <span class="tag">Rounds</span><div class="opts-row">${[5, 10, 15].map(n => `<button class="chip ${n === s.rounds ? "on" : ""}" data-act="pset" data-k="rounds" data-v="${n}">${n}</button>`).join("")}</div>
      <span class="tag">Answers</span><div class="opts-row">${[["choice", "Pick from four"], ["type", "Type it"]].map(([k, l]) => `<button class="chip ${k === s.mode ? "on" : ""}" data-act="pset" data-k="mode" data-v="${k}">${l}</button>`).join("")}</div>
      ${s.cat === "family" ? `<p class="tag">${m.fam ? m.fam + " photos ready on the TV" : "Pick the photos on the TV first"}</p>` : ""}
      <button class="btn red" data-act="pstart" ${s.cat === "family" && !m.fam ? "disabled" : ""}>Start game <span>→</span></button></div>`
      : `<p class="tag">Waiting for ${esc(m.vipName)} to start</p>`}
  </div></main>`);
}
actions.pset = d => psend({ t: "settings", k: d.k, v: d.v });
actions.pstart = () => { if (Date.now() - (P.lobbyAt || 0) > 800) psend({ t: "start" }); };
actions.pnext = () => psend({ t: "next" });
actions.pagain = () => { P.lobbyAt = Date.now() + 2000; psend({ t: "again" }); };

function pQuestion(m) {
  P.q = m; const t0 = Date.now() - (m.secs - m.left) * 1000;
  const typed = m.mode === "type";
  let body;
  if (m.done) body = doneView(m);
  else if (typed) body = `<form data-submit="ptype" style="display:flex;flex-direction:column;gap:.8rem" class="grow"><label class="field"><span class="tag">What is it?</span><input id="tx" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="Type your guess"></label><button class="btn" type="submit">Guess <span>→</span></button><p class="toast" id="ts"></p></form>`;
  else body = `<div class="choices">${m.options.map((o, i) => `<button class="choice" data-act="pick" data-i="${i}"><span>${LETTERS[i]}</span>${esc(o)}</button>`).join("")}</div>`;
  show(`<main>${phoneTop(`${m.n} / ${m.total}`)}<div class="pbar"><i id="pb"></i></div>${body}</main>`);
  const pb = $("#pb"); const upd = () => { const f = Math.max(0, 1 - (Date.now() - t0) / (m.secs * 1000)); if (pb) pb.style.transform = `scaleX(${f})`; };
  upd(); P.tick = setInterval(upd, 100);
  if (typed && !m.done) setTimeout(() => $("#tx")?.focus(), 50);
}
function doneView(m) {
  return `<div class="grow"><h2>${m.got ? "Got it" : "Locked in"}<span class="red">.</span></h2><p class="tag">Waiting for everyone else</p></div>`;
}
actions.pick = d => {
  const cs = root.querySelector(".choices"); if (!cs || cs.classList.contains("locked")) return;
  cs.classList.add("locked"); cs.children[+d.i].classList.add("sel");
  psend({ t: "answer", i: +d.i });
};
actions.ptype = () => {
  const i = $("#tx"); const v = i.value.trim(); if (!v) return;
  psend({ t: "answer", text: v }); i.value = ""; const ts = $("#ts"); if (ts) ts.textContent = "";
};
function pAck(m) {
  if (m.done) { const q = P.q || {}; const wrap = root.querySelector("main"); const bar = wrap.querySelector(".pbar"); [...wrap.children].forEach(c => { if (c !== wrap.firstElementChild && c !== bar) c.remove(); }); wrap.insertAdjacentHTML("beforeend", doneView({ got: m.ok })); }
  else { const ts = $("#ts"); if (ts) ts.textContent = "Not quite. Try again."; }
}
function pReveal(m) {
  show(`<main>${phoneTop()}<div class="grow">
    <span class="tag">${m.got ? "Correct" : "Not this time"}</span>
    <div class="big res ${m.got ? "" : "red"}">${m.got ? "+" + m.pts : "0"}</div>
    <p style="font-size:1.4rem;font-weight:700;letter-spacing:-.03em">It was ${esc(m.answer)}<span class="red">.</span></p>
    <div style="flex:1"></div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;border-top:.14em solid var(--ink);padding-top:.7rem"><span class="tag">Place ${m.rank} of ${m.of}</span><b style="font-size:2rem;letter-spacing:-.04em">${m.score}</b></div>
    ${m.vip ? `<button class="btn ghost" data-act="pnext">${m.last ? "Final scores" : "Skip ahead"} <span>→</span></button>` : ""}
  </div></main>`);
}
function pFinal(m) {
  show(`<main>${phoneTop()}<div class="grow">
    <span class="tag">Final</span><h2>${m.rank === 1 ? "You<br>won" : "Place<br>" + m.rank}<span class="red">.</span></h2>
    <ul class="list">${m.board.map((p, i) => `<li><span>${pad2(i + 1)}</span>${esc(p.name)}<em style="color:var(--ink)">${p.score}</em></li>`).join("")}</ul>
    ${m.vip ? `<button class="btn red" data-act="pagain">Play again <span>→</span></button>` : `<p class="tag">Waiting for the host</p>`}
    <button class="btn ghost" data-act="home">Leave game <span>←</span></button>
  </div></main>`);
}

/* ================= BACK TO START ================= */
function goHome() {
  // TV: tell phones, close the room, reset
  if (H.peer) {
    clearTimeout(H.endT); clearTimeout(H.nextT); cancelAnimationFrame(H.raf); Sound.stop();
    online().forEach(p => send(p, { t: "bye" }));
    const peer = H.peer; H.peer = null; setTimeout(() => { try { peer.destroy(); } catch {} stopHostMQ(); }, 400);
    H.players = new Map(); H.phase = "lobby"; H.deck = []; H.qi = -1; H.code = "";
  }
  // phone: leave the room
  if (P.peer) { if (!P.closed) sendLeave(); P.closed = true; clearInterval(P.tick); clearTimeout(P.stuckT); clearTimeout(P.tryT); clearTimeout(P.noRoomT); stopPlayerMQ(); try { P.conn && P.conn.close(); } catch {} try { P.peer.destroy(); } catch {} P.peer = null; banner(""); }
  history.replaceState(null, "", location.pathname);
  landing();
}
actions.home = () => {
  const inGame = (H.peer && (H.phase !== "lobby" || online().length)) || (P.peer && !P.closed);
  if (inGame && !confirm(H.peer ? "End this game and go back to the start screen? Everyone will be disconnected." : "Leave this game and go back to the start screen?")) return;
  goHome();
};
document.addEventListener("keydown", e => { if (e.key === "Escape" && H.peer) actions.home(); });

/* ================= BOOT ================= */
const qs = new URLSearchParams(location.search);
if (qs.get("host") === "1") startHost();
else if (joinParam && LS.get("guess.name")) { landing(); } // show the form prefilled; one tap to join
else landing();
})();
