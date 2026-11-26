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
  let streak = 0;
  let hintTimer = 0;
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
  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = speechSynthesis.getVoices() || [];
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
  function stopSpeech() {
    if ("speechSynthesis" in window) {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {}
      currentAudio = null;
    }
  }
  function speakSynth(text, opts) {
    if (!("speechSynthesis" in window) || !text) return false;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = (opts && opts.rate) || 0.84;
      u.pitch = (opts && opts.pitch) || 1.18;
      u.volume = 1;
      if (!preferredVoice) refreshVoice();
      if (preferredVoice) u.voice = preferredVoice;
      speechSynthesis.speak(u);
      return true;
    } catch (_) { return false; }
  }
  function playRecorded(id, text, opts) {
    const el = getAudioEl(id);
    if (!el) return false;
    try {
      el.currentTime = 0;
      currentAudio = el;
      const p = el.play();
      if (p && p.catch) {
        p.catch(() => { speakSynth(text, opts); });
      }
      return true;
    } catch (_) { return false; }
  }
  function speak(id, text, opts) {
    stopSpeech();
    const apple = isApple();
    if (apple && preferredVoice && text) {
      if (speakSynth(text, opts)) return;
    }
    if (id && playRecorded(id, text, opts)) return;
    if (preferredVoice && text) speakSynth(text, opts);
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
    if ("speechSynthesis" in window) {
      refreshVoice();
      try { speechSynthesis.getVoices(); } catch (_) {}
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
    hintHideTimer = setTimeout(hideHand, 2800);
  }
  function clearHint() {
    clearInterval(hintTimer);
    hintTimer = 0;
    hintSpec = null;
    hideHand();
  }
  function setHint(spec) {
    clearHint();
    hintSpec = spec || null;
    if (!hintSpec) return;
    leoTalk();
    if (hintSpec.id || hintSpec.text) speak(hintSpec.id, hintSpec.text);
    // brief delay so layout has settled
    setTimeout(() => { if (hintSpec === spec) showHand(spec); }, 350);
    hintTimer = setInterval(() => {
      if (!hintSpec) return;
      leoTalk();
      speak(hintSpec.id, hintSpec.text);
      showHand(hintSpec);
    }, 6000);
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
    stopSpeech();
    sessionWins = 0;
    streak = 0;
    if (els.playStage) els.playStage.innerHTML = "";
    showScreen("home");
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
    speak("great-job", "Great job!", { pitch: 1.25, rate: 0.9 });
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
    setHint({ id: "pick-game", text: "Pick a game!", el: first, gesture: "tap" });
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
    if (currentWorld === "letters") setHint({ id: "tap-a-letter", text: "Tap a letter!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" });
    else if (currentWorld === "numbers") setHint({ id: "tap-a-number", text: "Tap a number!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" });
    else setHint({ id: "tap-an-animal", text: "Tap an animal!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" });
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
    speak("animal-" + animal.id, animal.name + "! " + animal.sound + "!");
    if (awardSticker("animal-" + animal.id)) {
      btn.classList.add("has-star");
      awardStar();
    }
    setHint({ id: "tap-an-animal", text: "Tap an animal!", el: btn, gesture: "tap" });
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
    const text = item.letter + "! " + item.letter + " says " + phonicsWord(item) + "! " + item.word + "!";
    speak("letter-" + item.id, text);
    if (awardSticker("letter-" + item.id)) {
      btn.classList.add("has-star");
      awardStar();
    }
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
        speak("count-" + state.tapped, NUM_WORDS[state.tapped - 1] + "!");
        if (state.tapped >= item.n) {
          state.done = true;
          clearHint();
          onCountComplete(item);
        } else {
          const next = els.countObjects.querySelector(".count-obj:not(.is-counted)");
          setHint({ id: "lets-count", text: "Count with me!", el: next, gesture: "tap" });
        }
      });
      els.countObjects.appendChild(btn);
    }
    showScreen("count");
    const firstObj = els.countObjects.querySelector(".count-obj");
    setHint({ id: "lets-count", text: "Count with me!", el: firstObj, gesture: "tap" });
  }

  function onCountComplete(item) {
    awardStar();
    const first = awardSticker("number-" + item.id);
    playYay();
    burstConfetti();
    setTimeout(() => {
      speak("yay-number-" + item.n, "Yay! That's " + item.word + "!", { pitch: 1.25, rate: 0.88 });
    }, 200);
    sessionWins += 1;
    clearTimeout(countAdvanceTimer);
    countAdvanceTimer = setTimeout(() => {
      if (sessionWins >= SESSION_GOAL) {
        showCelebrate();
      } else {
        els.pager.hidden = true;
        els.explore.classList.remove("has-pager");
        els.grid.className = "explore-grid numbers";
        buildNumberExplore();
        showScreen("explore");
      }
    }, 2600);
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

  function promptFind(target, isNew) {
    let id, text, tapId, tapText;
    if (findKind === "letters") {
      id = "where-letter-" + target.id;
      text = "Where is the " + target.letter + "?";
      tapId = "tap-letter-" + target.id;
      tapText = "Tap the " + target.letter + "!";
    } else if (findKind === "numbers") {
      id = "where-number-" + target.n;
      text = "Where is " + target.word + "?";
      tapId = "tap-number-" + target.n;
      tapText = "Tap the " + target.word + "!";
    } else {
      id = "where-animal-" + target.id;
      text = "Where is the " + target.name + "?";
      tapId = "tap-animal-" + target.id;
      tapText = "Tap the " + target.name + "!";
    }
    const right = els.choices.querySelector('.animal-btn[data-id="' + target.id + '"]');
    if (isNew) speak(id, text);
    else speak(tapId, tapText);
    setHint({ id: tapId, text: tapText, el: right, gesture: "tap" });
    leoTalk();
  }

  function praiseFind(item) {
    if (findKind === "letters") {
      speak("yay-letter-" + item.id, "Yay! That's the " + item.letter + "! " + item.word + "!", { pitch: 1.25, rate: 0.88 });
    } else if (findKind === "numbers") {
      speak("yay-number-" + item.n, "Yay! That's " + item.word + "!", { pitch: 1.25, rate: 0.88 });
    } else {
      speak("yay-animal-" + item.id, "Yay! That's the " + item.name + "! " + item.sound + "!", { pitch: 1.25, rate: 0.88 });
    }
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
      praiseFind(item);
      awardStar();
      awardSticker(stickerId(findKind, item));
      playSfx("sparkle");
      findRound += 1;
      sessionWins += 1;
      clearTimeout(findAdvanceTimer);
      findAdvanceTimer = setTimeout(() => {
        if (sessionWins >= SESSION_GOAL) showCelebrate();
        else startFindRound();
      }, 2800);
    } else {
      btn.classList.remove("is-wrong");
      void btn.offsetWidth;
      btn.classList.add("is-wrong");
      setTimeout(() => btn.classList.remove("is-wrong"), 560);
      promptFind(findTarget);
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
    const first = els.stickerTray.querySelector(".tray-item");
    setHint({ id: "drag-a-sticker", text: "Drag a sticker onto the picture!", el: first, toEl: els.stickerScene, gesture: first ? "drag" : "tap" });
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
    if (x < sr.left || x > sr.right || y < sr.top || y > sr.bottom) return;
    const pctX = ((x - sr.left) / sr.width) * 100 - 8;
    const pctY = ((y - sr.top) / sr.height) * 100 - 8;
    placeSceneSticker(item, Math.max(0, Math.min(84, pctX)), Math.max(0, Math.min(80, pctY)));
    playSfx("plop");
    playSfx("sparkle");
    persistScene();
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
  els.btnStart.addEventListener("click", () => {
    unlockAudio();
    startMusic();
    playSfx("fanfare");
    speak("hi", "Hi Leelee! Let's play!", { pitch: 1.22, rate: 0.9 });
    playYay();
    leoTalk();
    showScreen("home");
    setHint({ id: "pick-game", text: "Pick a game!", el: els.btnWorldAnimals, gesture: "tap" });
  });
  els.btnWorldAnimals.addEventListener("click", () => { playSfx("pop"); openWorld("animals"); });
  els.btnWorldLetters.addEventListener("click", () => { playSfx("pop"); openWorld("letters"); });
  els.btnWorldNumbers.addEventListener("click", () => { playSfx("pop"); openWorld("numbers"); });
  els.btnPrev.addEventListener("click", () => { playSfx("pop"); letterPage -= 1; buildLetterExplore(); setHint({ id: "tap-a-letter", text: "Tap a letter!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" }); });
  els.btnNext.addEventListener("click", () => { playSfx("pop"); letterPage += 1; buildLetterExplore(); setHint({ id: "tap-a-letter", text: "Tap a letter!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" }); });
  els.btnStickers.addEventListener("click", () => {
    playSfx("pop");
    buildStickers();
    showScreen("stickers");
    const first = els.stickerTray.querySelector(".tray-item");
    setHint({ id: "drag-a-sticker", text: "Drag a sticker onto the picture!", el: first, toEl: els.stickerScene, gesture: first ? "drag" : "tap" });
  });
  if (els.btnMusic) els.btnMusic.addEventListener("click", () => {
    setMusic(!musicOn);
    speak(musicOn ? "music-is-on" : "music-is-off", musicOn ? "Music is on." : "Music is off.");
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
      setHint({ id: "tap-a-number", text: "Tap a number!", el: els.grid.querySelector(".animal-btn"), gesture: "tap" });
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

  if ("speechSynthesis" in window) {
    refreshVoice();
    speechSynthesis.addEventListener("voiceschanged", refreshVoice);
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
    addWin: function () {
      sessionWins += 1;
      if (sessionWins >= SESSION_GOAL) showCelebrate();
      return sessionWins;
    }
  };

  showScreen("start");
})();
