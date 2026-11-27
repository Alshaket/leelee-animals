/* Leelee's World — animals, letters, and numbers for a 2-year-old */
(() => {
  "use strict";

  const Art = window.LeeleeArt;
  const STORE = "leelee-world-v1";

  const ANIMALS = [
    { id: "cow", name: "Cow", sound: "Moo", color: "#f3e5ab", art: "cow" },
    { id: "dog", name: "Dog", sound: "Woof", color: "#f2c07b", art: "dog" },
    { id: "cat", name: "Cat", sound: "Meow", color: "#f7c9a0", art: "cat" },
    { id: "duck", name: "Duck", sound: "Quack", color: "#fff4b0", art: "duck" },
    { id: "pig", name: "Pig", sound: "Oink", color: "#ffb3c6", art: "pig" },
    { id: "sheep", name: "Sheep", sound: "Baa", color: "#eef3ff", art: "sheep" },
    { id: "horse", name: "Horse", sound: "Neigh", color: "#f0d0a8", art: "horse" },
    { id: "lion", name: "Lion", sound: "Roar", color: "#ffb703", art: "lion" },
    { id: "elephant", name: "Elephant", sound: "Toot", color: "#c5c9e8", art: "elephant" },
    { id: "monkey", name: "Monkey", sound: "Oo-oo", color: "#e09f3e", art: "monkey" },
    { id: "frog", name: "Frog", sound: "Ribbit", color: "#8ac926", art: "frog" },
    { id: "chicken", name: "Chicken", sound: "Cluck", color: "#ffd6a5", art: "chicken" },
  ];

  const LETTERS = [
    { id: "a", letter: "A", word: "Apple", color: "#ffc9c9", glyph: "#c1121f", art: "apple" },
    { id: "b", letter: "B", word: "Ball", color: "#ffd6a5", glyph: "#e85d04", art: "ball" },
    { id: "c", letter: "C", word: "Cat", color: "#f7c9a0", glyph: "#c77d3a", art: "cat" },
    { id: "d", letter: "D", word: "Dog", color: "#f2c07b", glyph: "#8a5a2b", art: "dog" },
    { id: "e", letter: "E", word: "Elephant", color: "#c5c9e8", glyph: "#4c4f7a", art: "elephant" },
    { id: "f", letter: "F", word: "Frog", color: "#c8f0a8", glyph: "#2d6a12", art: "frog" },
    { id: "g", letter: "G", word: "Grapes", color: "#e0d4ff", glyph: "#5a189a", art: "grapes" },
    { id: "h", letter: "H", word: "Horse", color: "#f0d0a8", glyph: "#6b3f24", art: "horse" },
    { id: "i", letter: "I", word: "Ice cream", color: "#c8f0ff", glyph: "#0077b6", art: "iceCream" },
    { id: "j", letter: "J", word: "Juice", color: "#ffe0a8", glyph: "#e85d04", art: "juice" },
    { id: "k", letter: "K", word: "Kite", color: "#c8e0ff", glyph: "#1d4ed8", art: "kite" },
    { id: "l", letter: "L", word: "Lion", color: "#ffb703", glyph: "#9a4a1a", art: "lion" },
    { id: "m", letter: "M", word: "Monkey", color: "#e09f3e", glyph: "#6b3f24", art: "monkey" },
    { id: "n", letter: "N", word: "Nest", color: "#f0d0a8", glyph: "#6b3f24", art: "nest" },
    { id: "o", letter: "O", word: "Octopus", color: "#e0d4ff", glyph: "#5a189a", art: "octopus" },
    { id: "p", letter: "P", word: "Pig", color: "#ffb3c6", glyph: "#c05270", art: "pig" },
    { id: "q", letter: "Q", word: "Queen", color: "#ffe66d", glyph: "#b08900", art: "queen" },
    { id: "r", letter: "R", word: "Rainbow", color: "#d0f0ff", glyph: "#3a7bd5", art: "rainbow" },
    { id: "s", letter: "S", word: "Sun", color: "#fff4b0", glyph: "#e85d04", art: "sun" },
    { id: "t", letter: "T", word: "Tree", color: "#c8f0a8", glyph: "#2d6a12", art: "tree" },
    { id: "u", letter: "U", word: "Umbrella", color: "#ffc9c9", glyph: "#c1121f", art: "umbrella" },
    { id: "v", letter: "V", word: "Van", color: "#c8e0ff", glyph: "#1d4ed8", art: "van" },
    { id: "w", letter: "W", word: "Whale", color: "#b8d4ff", glyph: "#1d4ed8", art: "whale" },
    { id: "x", letter: "X", word: "Xylophone", color: "#ffd6a5", glyph: "#c1121f", art: "xylophone" },
    { id: "y", letter: "Y", word: "Yarn", color: "#ffb3c6", glyph: "#c05270", art: "yarn" },
    { id: "z", letter: "Z", word: "Zebra", color: "#eef3ff", glyph: "#2a1a0a", art: "zebra" },
  ];

  const NUM_WORDS = ["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];
  const NUM_COLORS = ["#ffc9c9","#ffd6a5","#fff4b0","#c8f0a8","#c8f0ff","#c8e0ff","#e0d4ff","#ffb3c6","#f0d0a8","#eef3ff"];
  const NUMBERS = NUM_WORDS.map((word, i) => ({
    id: String(i + 1), n: i + 1, word: word, color: NUM_COLORS[i],
  }));

  const COUNT_ARTS = ["apple", "star", "duck", "ball", "sun"];

  const els = {
    start: document.getElementById("screen-start"),
    home: document.getElementById("screen-home"),
    world: document.getElementById("screen-world"),
    explore: document.getElementById("screen-explore"),
    find: document.getElementById("screen-find"),
    count: document.getElementById("screen-count"),
    stickers: document.getElementById("screen-stickers"),
    grid: document.getElementById("explore-grid"),
    pager: document.getElementById("explore-pager"),
    choices: document.getElementById("find-choices"),
    findMascot: document.getElementById("find-mascot"),
    findTarget: document.getElementById("find-target"),
    spotlight: document.getElementById("spotlight"),
    spotlightArt: document.getElementById("spotlight-art"),
    spotlightLetter: document.getElementById("spotlight-letter"),
    spotlightBubble: document.getElementById("spotlight-bubble"),
    confetti: document.getElementById("confetti"),
    celebrate: document.getElementById("celebrate"),
    celebrateMascot: document.getElementById("celebrate-mascot"),
    celebrateStars: document.getElementById("celebrate-stars"),
    btnStart: document.getElementById("btn-start"),
    btnHome: document.getElementById("btn-home"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnReplay: document.getElementById("btn-replay"),
    btnStickers: document.getElementById("btn-stickers"),
    btnWorldAnimals: document.getElementById("btn-world-animals"),
    btnWorldLetters: document.getElementById("btn-world-letters"),
    btnWorldNumbers: document.getElementById("btn-world-numbers"),
    starTray: document.getElementById("star-tray"),
    startMascot: document.getElementById("start-mascot"),
    homeMascot: document.getElementById("home-mascot"),
    countNumeral: document.getElementById("count-numeral"),
    countObjects: document.getElementById("count-objects"),
    stickerScene: document.getElementById("sticker-scene"),
    stickerTray: document.getElementById("sticker-tray"),
    worldGrid: document.getElementById("world-grid"),
    play: document.getElementById("screen-play"),
    playStage: document.getElementById("play-stage"),
    playLeo: document.getElementById("play-leo"),
    grownups: document.getElementById("grownups"),
    hintHand: document.getElementById("hint-hand"),
    btnMusic: document.getElementById("btn-music"),
    btnGrownupsHome: document.getElementById("btn-grownups-home"),
    btnGrownupsClose: document.getElementById("btn-grownups-close"),
  };

  let audioCtx = null;
  let audioUnlocked = false;
  let preferredVoice = null;
  let currentAudio = null;
  let currentScreen = "start";
  let currentWorld = "animals";
  let letterPage = 0;
  let stickerPage = 0;
  let findKind = "animals";
  let findTarget = null;
  let findBusy = false;
  let findRound = 0;
  let lastFindId = null;
  let lastActivity = "find";
  let spotlightTimer = 0;
  let findAdvanceTimer = 0;
  let countAdvanceTimer = 0;
  let sessionWins = 0;
  let navGen = 0;
  let streak = 0;
  let hintTimer6 = 0;
  let hintTimer12 = 0;
  let hintRepeat = 0;
  let hintHideTimer = 0;
  let hintSpec = null;
  let musicEl = null;
  let musicOn = true;
  const tapCounts = {};
  const LETTERS_PER_PAGE = 6;
  const SESSION_GOAL = 3;
  try {
    musicOn = localStorage.getItem("leelee-music") !== "off";
  } catch (_) {}

  let progress = loadProgress();
  const audioCache = {};

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE) || "null");
      if (raw && typeof raw.stars === "number" && Array.isArray(raw.stickers)) {
        return { stars: raw.stars, stickers: raw.stickers.slice() };
      }
    } catch (_) {}
    return { stars: 0, stickers: [] };
  }
  function saveProgress() {
    try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch (_) {}
  }
  function hasSticker(id) { return progress.stickers.indexOf(id) !== -1; }
  function awardSticker(id) {
    if (!id || hasSticker(id)) return false;
    progress.stickers.push(id);
    saveProgress();
    return true;
  }
  function awardStar() {
    progress.stars += 1;
    streak += 1;
    saveProgress();
    renderStarTray(true);
  }
  function renderStarTray(animateLast) {
    const n = Math.min(Math.max(progress.stars, streak), 8);
    const show = Math.min(progress.stars, 8);
    els.starTray.innerHTML = "";
    for (let i = 0; i < show; i++) {
      const wrap = document.createElement("span");
      wrap.innerHTML = Art.star();
      if (animateLast && i === show - 1) wrap.className = "is-new";
      els.starTray.appendChild(wrap);
    }
  }

  function artHtml(name) {
    const fn = Art[name];
    return fn ? fn() : "";
  }

  // ---- Audio: prefer iPad voices; otherwise bundled mp3 (Fire / no voices) ----
  function hasSynth() {
    try {
      return !!(window.speechSynthesis && typeof window.speechSynthesis.getVoices === "function");
    } catch (_) { return false; }
  }
  function pickVoice() {
    if (!hasSynth()) return null;
    let voices = [];
    try { voices = speechSynthesis.getVoices() || []; } catch (_) { return null; }
    if (!voices.length) return null;
    const en = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
    const pool = en.length ? en : voices;
    const prefer = /samantha|karen|moira|allison|ava|susan|siri|zoe|nicky|google us english/i;
    return pool.find((v) => prefer.test(v.name)) ||
      pool.find((v) => /en-US/i.test(v.lang)) ||
      pool[0];
  }
  function refreshVoice() {
    preferredVoice = pickVoice() || preferredVoice;
  }
  function isApple() {
    return /iPad|iPhone|Macintosh/.test(navigator.userAgent || "");
  }
  function getAudioEl(id) {
    if (!id) return null;
    if (!audioCache[id]) {
      const a = new Audio("./audio/" + id + ".mp3");
      a.preload = "auto";
      audioCache[id] = a;
    }
    return audioCache[id];
  }
  let speakGen = 0;

  function stopSpeech() {
    speakGen += 1;
    if (hasSynth()) {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    if (currentAudio) {
      try {
        currentAudio.onended = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
  }
  function estimateMs(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(2500, words * 520 + 800);
  }
  function speakSynth(text, opts, onDone) {
    if (!hasSynth() || !text) return false;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = (opts && opts.rate) || 0.8;
      u.pitch = (opts && opts.pitch) || 1.16;
      u.volume = 1;
      if (!preferredVoice) refreshVoice();
      if (preferredVoice) u.voice = preferredVoice;
      if (onDone) {
        u.onend = onDone;
        u.onerror = onDone;
      }
      speechSynthesis.speak(u);
      return true;
    } catch (_) { return false; }
  }
  function playRecordedQueue(ids, text, opts, onDone) {
    const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
    if (!list.length) return false;
    let i = 0;
    function next() {
      if (i >= list.length) {
        if (onDone) onDone();
        return;
      }
      const id = list[i++];
      const el = getAudioEl(id);
      if (!el) { next(); return; }
      try {
        el.onended = null;
        el.currentTime = 0;
        currentAudio = el;
        const finished = () => {
          if (currentAudio === el) currentAudio = null;
          el.onended = null;
          next();
        };
        el.onended = finished;
        const p = el.play();
        if (p && p.catch) {
          p.catch(() => {
            el.onended = null;
            if (i === 1 && preferredVoice && text && speakSynth(text, opts, onDone)) return;
            next();
          });
        }
      } catch (_) { next(); }
    }
    next();
    return true;
  }
  function speak(id, text, opts) {
    stopSpeech();
    const myGen = speakGen;
    let finished = false;
    const userDone = opts && opts.onend;
    function onDone() {
      if (finished || myGen !== speakGen) return;
      finished = true;
      clearTimeout(watch);
      if (userDone) userDone();
    }
    duckMusic(true);
    const origDone = onDone;
    onDone = function () {
      if (myGen === speakGen) duckMusic(false);
      origDone();
    };
    const watch = setTimeout(onDone, estimateMs(text) + 600);
    const apple = isApple();
    if (apple && preferredVoice && text) {
      if (speakSynth(text, opts, onDone)) return;
    }
    if (id && playRecordedQueue(id, text, opts, onDone)) return;
    if (preferredVoice && text && speakSynth(text, opts, onDone)) return;
    onDone();
  }
  function line(id, fallback) {
    const dict = window.LeeleeLines || {};
    return (id && dict[id]) || fallback || "";
  }
  function speakLine(id, fallback, opts) {
    speak(id, line(id, fallback), opts);
  }
  function speakJoin(ids, opts) {
    const list = (ids || []).filter(Boolean);
    const text = list.map((k) => line(k)).filter(Boolean).join(" ");
    speak(list, text, opts);
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = audioCtx || new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const buf = audioCtx.createBuffer(1, 1, 22050);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(audioCtx.destination);
        src.start(0);
      }
    } catch (_) {}
    if (hasSynth()) {
      try { refreshVoice(); speechSynthesis.getVoices(); } catch (_) {}
    }
    startMusic();
  }

  function tone(freqStart, freqEnd, dur, type, gainVal, when) {
    if (!audioCtx) return;
    try {
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t0 = audioCtx.currentTime + (when || 0);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freqStart, t0);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), t0 + dur);
      }
      gain.gain.setValueAtTime(gainVal || 0.12, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (_) {}
  }
  function playPop() { tone(720, 220, 0.12, "sine", 0.11, 0); }
  function playYay() {
    tone(523.25, 523.25, 0.12, "triangle", 0.10, 0);
    tone(659.25, 659.25, 0.12, "triangle", 0.10, 0.1);
    tone(783.99, 783.99, 0.22, "triangle", 0.12, 0.2);
  }

  function playSfx(name) {
    const id = name.indexOf("sfx-") === 0 ? name : "sfx-" + name;
    try {
      const src = getAudioEl(id);
      if (!src) throw new Error("no sfx");
      const a = src.cloneNode();
      a.volume = 0.7;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      return;
    } catch (_) {}
    // Web Audio fallback
    if (name === "pop" || name === "sfx-pop") playPop();
    else if (name === "boing") tone(520, 160, 0.22, "sine", 0.14, 0);
    else if (name === "chime" || name === "sparkle" || name === "fanfare") {
      tone(659, 659, 0.12, "triangle", 0.1, 0);
      tone(988, 988, 0.18, "triangle", 0.1, 0.08);
    }
    else if (name === "plop") tone(420, 140, 0.16, "sine", 0.16, 0);
    else if (name === "balloon") { playPop(); tone(1400, 400, 0.08, "sine", 0.12, 0); }
  }

  function playAnimalSfx(id) {
    playSfx("sfx-animal-" + id);
  }

  function startMusic() {
    if (!musicOn || !audioUnlocked) return;
    try {
      if (!musicEl) {
        musicEl = new Audio("./audio/bgm.mp3");
        musicEl.loop = true;
        musicEl.volume = 0.16;
      }
      const p = musicEl.play();
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  }
  function stopMusic() {
    if (musicEl) { try { musicEl.pause(); } catch (_) {} }
  }
  function duckMusic(on) {
    if (!musicEl) return;
    try { musicEl.volume = on ? 0.05 : 0.16; } catch (_) {}
  }
  function setMusic(on) {
    musicOn = !!on;
    try { localStorage.setItem("leelee-music", musicOn ? "on" : "off"); } catch (_) {}
    updateMusicBtn();
    if (musicOn) startMusic(); else stopMusic();
  }
  function updateMusicBtn() {
    if (!els.btnMusic) return;
    els.btnMusic.textContent = musicOn ? "Music on" : "Music off";
    els.btnMusic.classList.toggle("is-off", !musicOn);
  }

  function leoTalk() {
    ["startMascot", "homeMascot", "findMascot", "playLeo", "celebrateMascot"].forEach((k) => {
      const el = els[k];
      if (!el || el.hidden) return;
      el.classList.remove("is-talking");
      void el.offsetWidth;
      el.classList.add("is-talking");
    });
  }

  function hideHand() {
    if (els.hintHand) els.hintHand.hidden = true;
    clearTimeout(hintHideTimer);
  }
  function showHand(spec) {
    const hand = els.hintHand;
    if (!hand) return;
    if (!spec || !spec.el || !spec.el.getBoundingClientRect) { hideHand(); return; }
    if (!hand.innerHTML) hand.innerHTML = Art.hand();
    const rect = spec.el.getBoundingClientRect();
    const app = document.getElementById("app").getBoundingClientRect();
    hand.hidden = false;
    hand.classList.toggle("is-drag", spec.gesture === "drag");
    hand.style.left = (rect.left + rect.width * 0.5 - app.left) + "px";
    hand.style.top = (rect.top + rect.height * 0.55 - app.top) + "px";
    if (spec.gesture === "drag" && spec.toEl) {
      const to = spec.toEl.getBoundingClientRect();
      hand.style.setProperty("--dx", (to.left - rect.left) + "px");
      hand.style.setProperty("--dy", (to.top - rect.top) + "px");
    } else {
      hand.style.setProperty("--dx", "40px");
      hand.style.setProperty("--dy", "-80px");
    }
    clearTimeout(hintHideTimer);
    hintHideTimer = setTimeout(hideHand, 5500);
  }
  function clearHintTimers() {
    clearTimeout(hintTimer6);
    clearTimeout(hintTimer12);
    clearTimeout(hintRepeat);
    clearInterval(hintRepeat);
    hintTimer6 = 0;
    hintTimer12 = 0;
    hintRepeat = 0;
  }
  function clearHint() {
    clearHintTimers();
    hintSpec = null;
    hideHand();
  }
  function isBusy() {
    return !!(window.Leelee && Leelee.busy);
  }
  function armIdle(spec) {
    clearHintTimers();
    if (!spec) return;
    // Point at the target quickly, even while Leo is still talking.
    hintTimer6 = setTimeout(() => {
      if (hintSpec !== spec) return;
      showHand(spec);
    }, 4000);
    function sayShort() {
      if (hintSpec !== spec || isBusy()) return;
      leoTalk();
      showHand(spec);
      const id = spec.shortId || spec.id;
      const text = spec.shortText || spec.text || line(id);
      if (id || text) speak(id, text);
    }
    function sayLong() {
      if (hintSpec !== spec || isBusy()) return;
      leoTalk();
      showHand(spec);
      const id = spec.longId || spec.shortId || spec.id;
      const text = spec.longText || spec.shortText || spec.text || line(id);
      if (id || text) speak(id, text);
    }
    hintTimer12 = setTimeout(sayShort, 7000);
    hintRepeat = setTimeout(function longThenRepeat() {
      sayLong();
      hintRepeat = setInterval(sayLong, 12000);
    }, 13000);
  }
  function setHint(spec) {
    clearHint();
    hintSpec = spec || null;
    if (!hintSpec) return;
    const skipIntro = hintSpec.speakNow === false;
    const introId = skipIntro ? null : (hintSpec.introId || hintSpec.id);
    const introText = skipIntro ? "" : (hintSpec.introText || hintSpec.text || line(introId));
    // Always start the visual hint clock now so a long intro does not delay the hand.
    armIdle(spec);
    if (introId || introText) {
      leoTalk();
      speak(introId, introText);
    }
  }

  function floatHeart(fromEl) {
    const app = document.getElementById("app");
    const r = fromEl.getBoundingClientRect();
    const a = app.getBoundingClientRect();
    const h = document.createElement("div");
    h.className = "float-heart";
    h.innerHTML = Art.heart();
    h.style.left = (r.left + r.width / 2 - a.left - 18) + "px";
    h.style.top = (r.top - a.top) + "px";
    app.appendChild(h);
    setTimeout(() => h.remove(), 850);
  }

  function openGrownups() {
    if (!els.grownups) return;
    updateMusicBtn();
    els.grownups.hidden = false;
    speakLine("intro-grownups", "This screen is for grown-ups. You can turn the music on or off, go home, or keep playing.");
    leoTalk();
  }
  function closeGrownups() {
    if (els.grownups) els.grownups.hidden = true;
  }

  // ---- Screens ----
  const SCREEN_IDS = {
    start: els.start, home: els.home, world: els.world,
    explore: els.explore, find: els.find, count: els.count,
    stickers: els.stickers, play: els.play,
  };

  function showScreen(name) {
    currentScreen = name;
    navGen += 1;
    Object.keys(SCREEN_IDS).forEach((key) => {
      const el = SCREEN_IDS[key];
      const on = key === name;
      el.hidden = !on;
      el.classList.toggle("is-active", on);
    });
    const showHouse = name !== "start";
    els.btnHome.hidden = !showHouse;
    hideSpotlight();
    hideCelebrate();
    closeGrownups();
    clearHint();
    clearTimeout(findAdvanceTimer);
    clearTimeout(countAdvanceTimer);
    findBusy = false;
    document.body.classList.remove("is-celebrate");
    if (els.playLeo) {
      els.playLeo.hidden = name !== "play";
      if (name === "play") els.playLeo.innerHTML = Art.mascot();
    }
  }

  function goHome() {
    sessionWins = 0;
    streak = 0;
    if (els.playStage) els.playStage.innerHTML = "";
    showScreen("home");
    setHint({
      introId: "intro-home",
      introText: line("intro-home", "Welcome back! Tap a world to play."),
      shortId: "home-short",
      shortText: line("home-short", "Tap a picture to pick a world!"),
      longId: "home-long",
      longText: line("home-long"),
      el: els.btnWorldAnimals,
      gesture: "tap"
    });
  }

  function hideSpotlight() {
    els.spotlight.hidden = true;
    clearTimeout(spotlightTimer);
  }
  function hideCelebrate() {
    els.celebrate.hidden = true;
  }

  function showSpotlight(opts) {
    const letter = opts.letter || "";
    els.spotlightLetter.hidden = !letter;
    els.spotlightLetter.textContent = letter;
    els.spotlightBubble.classList.toggle("has-letter", !!letter);
    els.spotlightArt.innerHTML = opts.html || "";
    els.spotlight.hidden = false;
    const art = els.spotlightArt;
    art.style.animation = "none";
    void art.offsetWidth;
    art.style.animation = "";
    clearTimeout(spotlightTimer);
    spotlightTimer = setTimeout(hideSpotlight, 2400);
  }

  function burstConfetti() {
    const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff85a1", "#c77dff", "#fff"];
    const shapes = ["✦", "★", "●", "✸", "✧"];
    for (let i = 0; i < 42; i++) {
      const el = document.createElement("span");
      el.className = "bit";
      el.textContent = shapes[i % shapes.length];
      el.style.color = colors[i % colors.length];
      el.style.left = Math.random() * 100 + "vw";
      el.style.fontSize = 18 + Math.random() * 22 + "px";
      el.style.setProperty("--dx", (Math.random() * 2 - 1) * 220 + "px");
      el.style.setProperty("--rot", (Math.random() * 800 - 400) + "deg");
      el.style.animationDelay = Math.random() * 0.18 + "s";
      el.style.animationDuration = 1.15 + Math.random() * 0.5 + "s";
      els.confetti.appendChild(el);
      setTimeout(() => el.remove(), 1800);
    }
  }

  function showCelebrate() {
    stopSpeech();
    els.celebrateMascot.innerHTML = Art.mascot();
    els.celebrateStars.innerHTML = Art.star() + Art.star() + Art.star();
    els.btnReplay.innerHTML = Art.replay();
    els.celebrate.hidden = false;
    burstConfetti();
    playYay();
    playSfx("fanfare");
    speakLine("great-job", "Great job, Leelee! You finished the game! Tap the big button to play again.", { pitch: 1.22, rate: 0.8 });
    leoTalk();
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function makeBtn(color, aria, html, onTap) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "animal-btn";
    btn.style.background = color;
    btn.setAttribute("aria-label", aria);
    btn.innerHTML = html;
    btn.addEventListener("click", (e) => { e.preventDefault(); onTap(btn); });
    return btn;
  }

  // ---- Worlds ----
  function openWorld(world) {
    currentWorld = world;
    showScreen("world");
    if (window.LeeleePlay && LeeleePlay.buildWorldGrid) {
      LeeleePlay.buildWorldGrid(world);
    }
    const first = els.worldGrid && els.worldGrid.querySelector(".mode-card");
    const introId = "intro-world-" + world;
    setHint({
      introId: introId,
      introText: line(introId, "Pick a game! Tap a picture to play."),
      shortId: "pick-game-short",
      shortText: line("pick-game-short", "Tap a picture to pick a game!"),
      longId: "pick-game-long",
      longText: line("pick-game-long"),
      el: first,
      gesture: "tap"
    });
  }

  function startExplore() {
    lastActivity = "explore";
    sessionWins = 0;
    els.grid.className = "explore-grid";
    if (currentWorld === "animals") {
      els.pager.hidden = true;
      els.explore.classList.remove("has-pager");
      buildAnimalExplore();
    } else if (currentWorld === "letters") {
      els.pager.hidden = false;
      els.explore.classList.add("has-pager");
      els.grid.classList.add("letters");
      buildLetterExplore();
    } else {
      els.pager.hidden = true;
      els.explore.classList.remove("has-pager");
      els.grid.classList.add("numbers");
      buildNumberExplore();
    }
    showScreen("explore");
    setExploreHint(true);
  }

  function setExploreHint(withIntro) {
    const first = els.grid.querySelector(".animal-btn");
    let introId, shortId, longId;
    if (currentWorld === "letters") {
      introId = "intro-explore-letters"; shortId = "explore-letters-short"; longId = "explore-letters-long";
    } else if (currentWorld === "numbers") {
      introId = "intro-explore-numbers"; shortId = "explore-numbers-short"; longId = "explore-numbers-long";
    } else {
      introId = "intro-explore-animals"; shortId = "explore-animals-short"; longId = "explore-animals-long";
    }
    setHint({
      speakNow: !withIntro ? false : undefined,
      introId: withIntro ? introId : undefined,
      introText: withIntro ? line(introId) : undefined,
      shortId: shortId,
      shortText: line(shortId),
      longId: longId,
      longText: line(longId),
      el: first,
      gesture: "tap"
    });
  }

  function startFind() {
    lastActivity = "find";
    sessionWins = 0;
    findRound = 0;
    findKind = currentWorld;
    els.findMascot.innerHTML = Art.mascot();
    showScreen("find");
    startFindRound();
  }

  // ---- Animals ----
  function buildAnimalExplore() {
    els.grid.innerHTML = "";
    ANIMALS.forEach((animal) => {
      const html = `<span class="art">${artHtml(animal.art)}</span>`;
      const btn = makeBtn(animal.color, animal.name, html, () => onExploreAnimal(animal, btn));
      btn.dataset.id = animal.id;
      if (hasSticker("animal-" + animal.id)) btn.classList.add("has-star");
      els.grid.appendChild(btn);
    });
  }
  function onExploreAnimal(animal, btn) {
    playSfx("pop");
    playAnimalSfx(animal.id);
    const n = (tapCounts[animal.id] = (tapCounts[animal.id] || 0) + 1);
    btn.classList.remove("is-bounce", "is-wiggle", "is-spin");
    void btn.offsetWidth;
    if (n >= 3) {
      btn.classList.add("is-spin");
      playSfx("sparkle");
      floatHeart(btn);
    } else if (n === 2) {
      btn.classList.add("is-wiggle");
      playSfx("boing");
    } else {
      btn.classList.add("is-bounce");
    }
    setTimeout(() => btn.classList.remove("is-bounce", "is-wiggle", "is-spin"), 800);
    showSpotlight({ html: artHtml(animal.art) });
    speakLine("animal-" + animal.id, "This is a " + animal.name.toLowerCase() + ". The " + animal.name.toLowerCase() + " says " + animal.sound.toLowerCase() + "!");
    if (awardSticker("animal-" + animal.id)) {
      btn.classList.add("has-star");
      awardStar();
    }
    const next = els.grid.querySelector('.animal-btn[data-id]:not([data-id="' + animal.id + '"])') || btn;
    setHint({
      speakNow: false,
      shortId: "explore-animals-short",
      shortText: line("explore-animals-short", "Tap an animal!"),
      longId: "explore-animals-long",
      longText: line("explore-animals-long"),
      el: next,
      gesture: "tap"
    });
  }

  // ---- Letters ----
  function letterCardHtml(item) {
    return `<span class="tile-stack"><span class="glyph" style="color:${item.glyph}">${item.letter}</span><span class="mini-art">${artHtml(item.art)}</span></span>`;
  }
  function buildLetterExplore() {
    const pages = Math.ceil(LETTERS.length / LETTERS_PER_PAGE);
    if (letterPage < 0) letterPage = pages - 1;
    if (letterPage >= pages) letterPage = 0;
    const slice = LETTERS.slice(letterPage * LETTERS_PER_PAGE, letterPage * LETTERS_PER_PAGE + LETTERS_PER_PAGE);
    els.grid.innerHTML = "";
    slice.forEach((item) => {
      const btn = makeBtn(item.color, item.letter + " " + item.word, letterCardHtml(item), () => onExploreLetter(item, btn));
      btn.dataset.id = item.id;
      if (hasSticker("letter-" + item.id)) btn.classList.add("has-star");
      els.grid.appendChild(btn);
    });
  }
  function onExploreLetter(item, btn) {
    playSfx("pop");
    btn.classList.remove("is-bounce");
    void btn.offsetWidth;
    btn.classList.add("is-bounce");
    setTimeout(() => btn.classList.remove("is-bounce"), 750);
    showSpotlight({ letter: item.letter, html: artHtml(item.art) });
    const ph = phonicsWord(item);
    const text = item.letter + " is for " + item.word + ". " + item.letter + " says " + ph + ", " + ph + ", " + item.word + "!";
    speakLine("letter-" + item.id, text);
    if (awardSticker("letter-" + item.id)) {
      btn.classList.add("has-star");
      awardStar();
    }
    const next = els.grid.querySelector('.animal-btn[data-id]:not([data-id="' + item.id + '"])') || btn;
    setHint({
      speakNow: false,
      shortId: "explore-letters-short",
      shortText: line("explore-letters-short", "Tap a letter!"),
      longId: "explore-letters-long",
      longText: line("explore-letters-long"),
      el: next,
      gesture: "tap"
    });
  }
  function phonicsWord(item) {
    const map = {
      a: "ah", b: "buh", c: "kuh", d: "duh", e: "eh", f: "fff", g: "guh",
      h: "huh", i: "eye", j: "juh", k: "kuh", l: "lll", m: "mmm", n: "nnn",
      o: "ah", p: "puh", q: "kwuh", r: "rrr", s: "sss", t: "tuh", u: "uh",
      v: "vvv", w: "wuh", x: "ks", y: "yuh", z: "zzz",
    };
    return map[item.id] || item.letter;
  }

  // ---- Numbers ----
  function numberCardHtml(item) {
    let dots = "";
    for (let i = 0; i < item.n; i++) dots += `<span class="dot"></span>`;
    return `<span class="num-tile"><span class="glyph">${item.n}</span><span class="dots">${dots}</span></span>`;
  }
  function buildNumberExplore() {
    els.grid.innerHTML = "";
    NUMBERS.forEach((item) => {
      const btn = makeBtn(item.color, item.word, numberCardHtml(item), () => startCount(item));
      btn.dataset.id = item.id;
      if (hasSticker("number-" + item.id)) btn.classList.add("has-star");
      els.grid.appendChild(btn);
    });
  }

  function startCount(item) {
    lastActivity = "count";
    stopSpeech();
    els.countNumeral.textContent = String(item.n);
    els.countObjects.innerHTML = "";
    const artName = COUNT_ARTS[(item.n - 1) % COUNT_ARTS.length];
    const size = item.n <= 3 ? "min(32vmin, 220px)" : item.n <= 6 ? "min(24vmin, 170px)" : "min(18vmin, 128px)";
    const state = { item: item, tapped: 0, done: false };
    for (let i = 0; i < item.n; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "count-obj";
      btn.style.width = size;
      btn.style.height = size;
      btn.setAttribute("aria-label", "Count");
      btn.innerHTML = `<span class="art">${artHtml(artName)}</span>`;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (state.done || btn.classList.contains("is-counted")) return;
        btn.classList.add("is-counted");
        state.tapped += 1;
        playSfx("pop");
        speakLine("count-" + state.tapped, NUM_WORDS[state.tapped - 1] + "!");
        if (state.tapped >= item.n) {
          state.done = true;
          clearHint();
          onCountComplete(item);
        } else {
          const next = els.countObjects.querySelector(".count-obj:not(.is-counted)");
          setHint({
            speakNow: false,
            shortId: "count-next",
            shortText: line("count-next", "Tap the next one!"),
            longId: "count-long-" + item.n,
            longText: line("count-long-" + item.n, "Count with me! Tap the next picture."),
            el: next,
            gesture: "tap"
          });
        }
      });
      els.countObjects.appendChild(btn);
    }
    showScreen("count");
    const firstObj = els.countObjects.querySelector(".count-obj");
    setHint({
      introId: "intro-count-" + item.n,
      introText: line("intro-count-" + item.n, item.word + "! Let's count. Tap each picture, one at a time."),
      shortId: "count-next",
      shortText: line("count-next", "Tap the next one!"),
      longId: "count-long-" + item.n,
      longText: line("count-long-" + item.n),
      el: firstObj,
      gesture: "tap"
    });
  }

  function onCountComplete(item) {
    awardStar();
    const first = awardSticker("number-" + item.id);
    playYay();
    burstConfetti();
    speakLine("yay-count-" + item.n, "Yay! You counted " + item.word.toLowerCase() + "!", { pitch: 1.2, rate: 0.8 });
    sessionWins += 1;
    clearTimeout(countAdvanceTimer);
    const countGen = navGen;
    countAdvanceTimer = setTimeout(() => {
      if (countGen !== navGen) return;
      if ((els.grownups && !els.grownups.hidden) || (els.btnHome && els.btnHome.classList.contains("is-holding"))) return;
      if (sessionWins >= SESSION_GOAL) {
        showCelebrate();
      } else {
        els.pager.hidden = true;
        els.explore.classList.remove("has-pager");
        els.grid.className = "explore-grid numbers";
        buildNumberExplore();
        showScreen("explore");
      }
    }, 1600);
  }

  // ---- Find it (animals, letters, or numbers) ----
  function poolFor(kind) {
    if (kind === "letters") return LETTERS;
    if (kind === "numbers") return NUMBERS;
    return ANIMALS;
  }
  function findCardHtml(kind, item) {
    if (kind === "letters") return letterCardHtml(item);
    if (kind === "numbers") return numberCardHtml(item);
    return `<span class="art">${artHtml(item.art)}</span>`;
  }
  function findPromptHtml(kind, item) {
    if (kind === "letters") return letterCardHtml(item);
    if (kind === "numbers") return numberCardHtml(item);
    return `<span class="art">${artHtml(item.art)}</span>`;
  }
  function stickerId(kind, item) {
    if (kind === "letters") return "letter-" + item.id;
    if (kind === "numbers") return "number-" + item.id;
    return "animal-" + item.id;
  }

  function startFindRound() {
    findBusy = false;
    document.body.classList.remove("is-celebrate");
    const pool = poolFor(findKind).slice();
    shuffle(pool);
    const count = Math.random() < 0.45 ? 2 : 3;
    let target = pool.find((a) => a.id !== lastFindId) || pool[0];
    lastFindId = target.id;
    findTarget = target;
    const others = pool.filter((a) => a.id !== target.id);
    const choices = [target].concat(others.slice(0, count - 1));
    shuffle(choices);

    els.findTarget.innerHTML = findPromptHtml(findKind, target);
    els.findTarget.style.background = target.color || "#fffdf7";
    els.choices.innerHTML = "";
    els.choices.dataset.target = target.id;
    els.choices.classList.toggle("is-two", choices.length === 2);
    choices.forEach((item) => {
      const btn = makeBtn(item.color, item.letter || item.word || item.name, findCardHtml(findKind, item), () => onFindTap(item, btn));
      btn.dataset.id = item.id;
      els.choices.appendChild(btn);
    });
    promptFind(target, true);
  }

  function findHintIds(item) {
    if (findKind === "letters") {
      return {
        introKind: "intro-find-letters",
        whereId: "where-letter-" + item.id,
        shortId: "find-short-letter-" + item.id,
        longId: "find-long-letter-" + item.id,
        thatsId: "thats-letter-" + item.id,
        wantId: "want-letter-" + item.id,
        yayId: "yay-letter-" + item.id,
        nextId: "find-next-letter-" + item.id
      };
    }
    if (findKind === "numbers") {
      return {
        introKind: "intro-find-numbers",
        whereId: "where-number-" + item.n,
        shortId: "find-short-number-" + item.n,
        longId: "find-long-number-" + item.n,
        thatsId: "thats-number-" + item.n,
        wantId: "want-number-" + item.n,
        yayId: "yay-number-" + item.n,
        nextId: "find-next-number-" + item.n
      };
    }
    return {
      introKind: "intro-find-animals",
      whereId: "where-animal-" + item.id,
      shortId: "find-short-" + item.id,
      longId: "find-long-" + item.id,
      thatsId: "thats-animal-" + item.id,
      wantId: "want-food-" + item.id, // unused for find; thats + long
      yayId: "yay-animal-" + item.id,
      nextId: "find-next-" + item.id
    };
  }

  function promptFind(target, isNew, wrongItem) {
    const ids = findHintIds(target);
    const right = els.choices.querySelector('.animal-btn[data-id="' + target.id + '"]');
    const shortT = line(ids.shortId, "Tap this one!");
    const longT = line(ids.longId, line(ids.whereId, "Can you find it?"));
    let introId = ids.whereId;
    let introText = line(ids.whereId, longT);
    if (wrongItem) {
      const w = findHintIds(wrongItem);
      introId = [w.thatsId, ids.longId];
      introText = (line(w.thatsId) + " " + longT).trim();
    } else if (isNew && findRound === 0) {
      introId = [ids.introKind, ids.longId];
      introText = (line(ids.introKind) + " " + longT).trim();
    }
    setHint({
      introId: introId,
      introText: introText,
      shortId: ids.shortId,
      shortText: shortT,
      longId: ids.longId,
      longText: longT,
      el: right,
      gesture: "tap"
    });
  }

  function praiseFind(item, more) {
    const ids = findHintIds(item);
    const id = more ? ids.nextId : ids.yayId;
    speakLine(id, line(ids.yayId, "Yay! You found it!"), { pitch: 1.2, rate: 0.8 });
  }

  function onFindTap(item, btn) {
    if (findBusy || !findTarget) return;
    if (item.id === findTarget.id) {
      findBusy = true;
      btn.classList.add("is-yay");
      playYay();
      burstConfetti();
      document.body.classList.add("is-celebrate");
      clearHint();
      const more = sessionWins + 1 < SESSION_GOAL;
      praiseFind(item, more);
      awardStar();
      awardSticker(stickerId(findKind, item));
      playSfx("sparkle");
      findRound += 1;
      sessionWins += 1;
      clearTimeout(findAdvanceTimer);
      const gen = navGen;
      findAdvanceTimer = setTimeout(() => {
        if (gen !== navGen) return;
        if ((els.grownups && !els.grownups.hidden) || (els.btnHome && els.btnHome.classList.contains("is-holding"))) return;
        if (sessionWins >= SESSION_GOAL) showCelebrate();
        else startFindRound();
      }, more ? 1600 : 1400);
    } else {
      btn.classList.remove("is-wrong");
      void btn.offsetWidth;
      btn.classList.add("is-wrong");
      setTimeout(() => btn.classList.remove("is-wrong"), 560);
      promptFind(findTarget, false, item);
    }
  }

  // ---- Stickers (drag onto a scene) ----
  function allStickerItems() {
    const list = [];
    ANIMALS.forEach((a) => list.push({ id: "animal-" + a.id, color: a.color, html: `<span class="art">${artHtml(a.art)}</span>` }));
    LETTERS.forEach((a) => list.push({ id: "letter-" + a.id, color: a.color, html: letterCardHtml(a) }));
    NUMBERS.forEach((a) => list.push({ id: "number-" + a.id, color: a.color, html: numberCardHtml(a) }));
    return list;
  }
  function loadScene() {
    try { return JSON.parse(localStorage.getItem(STORE + "-scene") || "[]") || []; }
    catch (_) { return []; }
  }
  function saveScene(items) {
    try { localStorage.setItem(STORE + "-scene", JSON.stringify(items)); } catch (_) {}
  }
  function buildStickers() {
    const catalog = allStickerItems();
    const byId = {};
    catalog.forEach((s) => { byId[s.id] = s; });
    els.stickerScene.innerHTML = "";
    els.stickerTray.innerHTML = "";
    loadScene().forEach((p) => {
      if (!byId[p.id]) return;
      placeSceneSticker(byId[p.id], p.x, p.y);
    });
    catalog.filter((s) => hasSticker(s.id)).forEach((s) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "tray-item";
      item.style.background = s.color;
      item.innerHTML = s.html;
      item.setAttribute("aria-label", s.id);
      enableDrag(item, (cx, cy, ev) => dropTraySticker(s, ev));
      els.stickerTray.appendChild(item);
    });
  }
  function startStickerHints(withIntro) {
    const first = els.stickerTray.querySelector(".tray-item");
    if (!first) {
      setHint({
        introId: "stickers-empty",
        introText: line("stickers-empty"),
        shortId: "stickers-empty",
        shortText: line("stickers-empty"),
        longId: "stickers-empty",
        longText: line("stickers-empty"),
        el: els.btnStickers,
        gesture: "tap"
      });
      return;
    }
    setHint({
      speakNow: withIntro === false ? false : undefined,
      introId: "intro-stickers",
      introText: line("intro-stickers"),
      shortId: "stickers-short",
      shortText: line("stickers-short", "Drag a sticker onto the picture."),
      longId: "stickers-long",
      longText: line("stickers-long"),
      el: first,
      toEl: els.stickerScene,
      gesture: "drag"
    });
  }
  function placeSceneSticker(item, x, y) {
    const el = document.createElement("div");
    el.className = "sticker-on-scene";
    el.dataset.id = item.id;
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.innerHTML = item.html;
    enableDrag(el, null, () => persistScene());
    els.stickerScene.appendChild(el);
  }
  function dropTraySticker(item, ev) {
    const sr = els.stickerScene.getBoundingClientRect();
    const x = ev.clientX, y = ev.clientY;
    const pad = 36;
    if (x < sr.left - pad || x > sr.right + pad || y < sr.top - pad || y > sr.bottom + pad) return;
    const pctX = ((x - sr.left) / sr.width) * 100 - 8;
    const pctY = ((y - sr.top) / sr.height) * 100 - 8;
    placeSceneSticker(item, Math.max(0, Math.min(84, pctX)), Math.max(0, Math.min(80, pctY)));
    playSfx("plop");
    playSfx("sparkle");
    persistScene();
    speakLine("yay-sticker", "Nice! Your sticker is on the picture. You can add more!");
    startStickerHints(false);
  }
  function persistScene() {
    const sr = els.stickerScene.getBoundingClientRect();
    const items = [];
    els.stickerScene.querySelectorAll(".sticker-on-scene").forEach((el) => {
      const r = el.getBoundingClientRect();
      items.push({
        id: el.dataset.id,
        x: ((r.left - sr.left) / sr.width) * 100,
        y: ((r.top - sr.top) / sr.height) * 100,
      });
    });
    saveScene(items);
  }
  function enableDrag(el, onDrop, onMoveEnd) {
    let ox = 0, oy = 0, dragging = false, moved = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      dragging = true; moved = false;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      const r = el.getBoundingClientRect();
      ox = e.clientX - r.left; oy = e.clientY - r.top;
      el.classList.add("is-dragging");
      if (el.classList.contains("tray-item")) {
        el.style.position = "fixed";
        el.style.zIndex = "30";
        el.style.left = (e.clientX - ox) + "px";
        el.style.top = (e.clientY - oy) + "px";
        el.style.width = r.width + "px";
        el.style.height = r.height + "px";
      }
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moved = true;
      if (el.classList.contains("sticker-on-scene")) {
        const sr = els.stickerScene.getBoundingClientRect();
        let x = e.clientX - sr.left - ox;
        let y = e.clientY - sr.top - oy;
        el.style.left = Math.max(0, Math.min(sr.width - el.offsetWidth, x)) + "px";
        el.style.top = Math.max(0, Math.min(sr.height - el.offsetHeight, y)) + "px";
      } else {
        el.style.left = (e.clientX - ox) + "px";
        el.style.top = (e.clientY - oy) + "px";
      }
    });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      if (onDrop && moved) onDrop(e.clientX, e.clientY, e);
      if (el.classList.contains("tray-item")) {
        el.style.position = "";
        el.style.zIndex = "";
        el.style.left = "";
        el.style.top = "";
        el.style.width = "";
        el.style.height = "";
      } else if (onMoveEnd) {
        // convert px back to %
        const sr = els.stickerScene.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        el.style.left = ((r.left - sr.left) / sr.width) * 100 + "%";
        el.style.top = ((r.top - sr.top) / sr.height) * 100 + "%";
        onMoveEnd();
      }
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  // ---- Parent long-press (0.5s) opens grown-ups ----
  (function setupParentHome() {
    const HOLD_MS = 500;
    let timer = 0;
    let holding = false;
    function startHold(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      try { els.btnHome.setPointerCapture(e.pointerId); } catch (_) {}
      holding = true;
      els.btnHome.classList.add("is-holding");
      const ring = els.btnHome.querySelector(".ring-fg");
      if (ring) {
        ring.style.animation = "none";
        void ring.getBoundingClientRect();
        ring.style.animation = "";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!holding) return;
        holding = false;
        els.btnHome.classList.remove("is-holding");
        openGrownups();
      }, HOLD_MS);
    }
    function endHold(e) {
      if (e) e.preventDefault();
      holding = false;
      clearTimeout(timer);
      els.btnHome.classList.remove("is-holding");
    }
    els.btnHome.addEventListener("pointerdown", startHold);
    els.btnHome.addEventListener("pointerup", endHold);
    els.btnHome.addEventListener("pointercancel", endHold);
    els.btnHome.addEventListener("lostpointercapture", endHold);
    els.btnHome.addEventListener("contextmenu", (e) => e.preventDefault());
    els.btnHome.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); });
  })();

  // ---- Navigation ----
  function describeOnHover(el, id) {
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      speakLine(id);
      leoTalk();
    });
  }
  describeOnHover(els.btnWorldAnimals, "world-animals");
  describeOnHover(els.btnWorldLetters, "world-letters");
  describeOnHover(els.btnWorldNumbers, "world-numbers");
  describeOnHover(els.btnStickers, "world-stickers");

  els.btnStart.addEventListener("click", () => {
    unlockAudio();
    startMusic();
    playSfx("fanfare");
    playYay();
    showScreen("home");
    setHint({
      introId: "hi",
      introText: line("hi", "Hi Leelee! I'm Leo. This is your play world. Tap a picture to start a game!"),
      shortId: "home-short",
      shortText: line("home-short", "Tap a picture to pick a world!"),
      longId: "home-long",
      longText: line("home-long"),
      el: els.btnWorldAnimals,
      gesture: "tap"
    });
  });
  els.btnWorldAnimals.addEventListener("click", () => { playSfx("pop"); openWorld("animals"); });
  els.btnWorldLetters.addEventListener("click", () => { playSfx("pop"); openWorld("letters"); });
  els.btnWorldNumbers.addEventListener("click", () => { playSfx("pop"); openWorld("numbers"); });
  els.btnPrev.addEventListener("click", () => { playSfx("pop"); letterPage -= 1; buildLetterExplore(); setExploreHint(false); });
  els.btnNext.addEventListener("click", () => { playSfx("pop"); letterPage += 1; buildLetterExplore(); setExploreHint(false); });
  els.btnStickers.addEventListener("click", () => {
    playSfx("pop");
    buildStickers();
    showScreen("stickers");
    startStickerHints();
  });
  if (els.btnMusic) els.btnMusic.addEventListener("click", () => {
    setMusic(!musicOn);
    speakLine(musicOn ? "music-is-on" : "music-is-off", musicOn ? "Okay! The music is on." : "Okay! The music is off.");
  });
  if (els.btnGrownupsHome) els.btnGrownupsHome.addEventListener("click", () => { closeGrownups(); goHome(); });
  if (els.btnGrownupsClose) els.btnGrownupsClose.addEventListener("click", () => { closeGrownups(); });
  els.spotlight.addEventListener("click", hideSpotlight);
  els.btnReplay.addEventListener("click", () => {
    hideCelebrate();
    sessionWins = 0;
    if (lastActivity === "find") {
      startFind();
    } else if (lastActivity === "count") {
      els.grid.className = "explore-grid numbers";
      els.pager.hidden = true;
      els.explore.classList.remove("has-pager");
      buildNumberExplore();
      showScreen("explore");
      setExploreHint(true);
    } else if (window.LeeleePlay && LeeleePlay.replay && (lastActivity === "help" || lastActivity === "peek" || lastActivity === "balloons" || lastActivity === "trace")) {
      LeeleePlay.replay();
    } else if (lastActivity === "explore") {
      startExplore();
    } else {
      showScreen("world");
    }
  });

  // ---- Guards (iPad + Fire / Silk) ----
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("gesturechange", (e) => e.preventDefault());
  document.addEventListener("gestureend", (e) => e.preventDefault());
  document.addEventListener("dblclick", (e) => e.preventDefault());
  document.addEventListener("dragstart", (e) => e.preventDefault());
  document.addEventListener("touchmove", (e) => {
    if (e.target && e.target.closest && e.target.closest(".sticker-tray, .grownups-card")) return;
    e.preventDefault();
  }, { passive: false });

  if (hasSynth()) {
    try {
      refreshVoice();
      if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", refreshVoice);
    } catch (_) {}
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // ---- First paint ----
  els.startMascot.innerHTML = Art.mascot();
  els.homeMascot.innerHTML = Art.mascot();
  els.btnStickers.innerHTML = Art.book();
  els.btnReplay.innerHTML = Art.replay();
  updateMusicBtn();

  function fillWorld(el, htmls) {
    const wrap = document.createElement("div");
    wrap.className = "world-art";
    htmls.forEach((h) => {
      const s = document.createElement("span");
      s.innerHTML = h;
      wrap.appendChild(s);
    });
    el.innerHTML = "";
    el.appendChild(wrap);
  }
  fillWorld(els.btnWorldAnimals, [Art.cow(), Art.lion(), Art.frog()]);
  fillWorld(els.btnWorldLetters, [Art.letter("A", "#e63946"), Art.letter("B", "#4d96ff"), Art.letter("C", "#f4a261")]);
  fillWorld(els.btnWorldNumbers, [Art.letter("1", "#e85d04"), Art.letter("2", "#3ea016"), Art.letter("3", "#4d96ff")]);
  renderStarTray();

  window.Leelee = {
    Art: Art, ANIMALS: ANIMALS, LETTERS: LETTERS, NUMBERS: NUMBERS, NUM_WORDS: NUM_WORDS,
    els: els, speak: speak, stopSpeech: stopSpeech, unlockAudio: unlockAudio,
    awardStar: awardStar, awardSticker: awardSticker, hasSticker: hasSticker,
    playSfx: playSfx, playAnimalSfx: playAnimalSfx, playPop: playPop, playYay: playYay,
    burstConfetti: burstConfetti, showCelebrate: showCelebrate, hideCelebrate: hideCelebrate,
    showScreen: showScreen, goHome: goHome, shuffle: shuffle, makeBtn: makeBtn,
    artHtml: artHtml, setHint: setHint, clearHint: clearHint, showHand: showHand,
    hideHand: hideHand, leoTalk: leoTalk, floatHeart: floatHeart,
    startExplore: startExplore, startFind: startFind, startCount: startCount,
    letterCardHtml: letterCardHtml, numberCardHtml: numberCardHtml,
    SESSION_GOAL: SESSION_GOAL,
    get currentWorld() { return currentWorld; },
    get sessionWins() { return sessionWins; },
    set sessionWins(v) { sessionWins = v; },
    get lastActivity() { return lastActivity; },
    set lastActivity(v) { lastActivity = v; },
    get navGen() { return navGen; },
    addWin: function (opts) {
      sessionWins += 1;
      if (sessionWins >= SESSION_GOAL) {
        const wait = (opts && opts.celebrateAfter) || 0;
        if (wait) setTimeout(showCelebrate, wait);
        else showCelebrate();
      }
      return sessionWins;
    },
    line: line, speakLine: speakLine, speakJoin: speakJoin, estimateMs: estimateMs,
    busy: false
  };

  showScreen("start");
})();
