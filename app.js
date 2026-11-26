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
    btnExplore: document.getElementById("btn-explore"),
    btnFind: document.getElementById("btn-find"),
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
    stickerGrid: document.getElementById("sticker-grid"),
    btnStickerPrev: document.getElementById("btn-sticker-prev"),
    btnStickerNext: document.getElementById("btn-sticker-next"),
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
  const LETTERS_PER_PAGE = 6;
  const STICKERS_PER_PAGE = 9;
  const SESSION_GOAL = 3;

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
    saveProgress();
    renderStarTray();
  }
  function renderStarTray() {
    const n = Math.min(progress.stars, 8);
    els.starTray.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const wrap = document.createElement("span");
      wrap.innerHTML = Art.star();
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

  // ---- Screens ----
  const SCREEN_IDS = {
    start: els.start, home: els.home, world: els.world,
    explore: els.explore, find: els.find, count: els.count, stickers: els.stickers,
  };

  function showScreen(name) {
    currentScreen = name;
    Object.keys(SCREEN_IDS).forEach((key) => {
      const el = SCREEN_IDS[key];
      const on = key === name;
      el.hidden = !on;
      el.classList.toggle("is-active", on);
    });
    const inPlay = name === "world" || name === "explore" || name === "find" ||
      name === "count" || name === "stickers";
    els.btnHome.hidden = !inPlay;
    hideSpotlight();
    hideCelebrate();
    clearTimeout(findAdvanceTimer);
    clearTimeout(countAdvanceTimer);
    findBusy = false;
    document.body.classList.remove("is-celebrate");
  }

  function goHome() {
    stopSpeech();
    sessionWins = 0;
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
    speak("great-job", "Great job!", { pitch: 1.25, rate: 0.9 });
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
    playPop();
    btn.classList.remove("is-bounce");
    void btn.offsetWidth;
    btn.classList.add("is-bounce");
    setTimeout(() => btn.classList.remove("is-bounce"), 750);
    showSpotlight({ html: artHtml(animal.art) });
    speak("animal-" + animal.id, animal.name + "! " + animal.sound + "!");
    if (awardSticker("animal-" + animal.id)) {
      btn.classList.add("has-star");
      awardStar();
    }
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
    playPop();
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
        playPop();
        speak("count-" + state.tapped, NUM_WORDS[state.tapped - 1] + "!");
        if (state.tapped >= item.n) {
          state.done = true;
          onCountComplete(item);
        }
      });
      els.countObjects.appendChild(btn);
    }
    showScreen("count");
    speak("lets-count", "Let's count!");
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
    promptFind(target);
  }

  function promptFind(target) {
    if (findKind === "letters") {
      speak("where-letter-" + target.id, "Where is the " + target.letter + "?");
    } else if (findKind === "numbers") {
      speak("where-number-" + target.n, "Where is " + target.word + "?");
    } else {
      speak("where-animal-" + target.id, "Where is the " + target.name + "?");
    }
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
      praiseFind(item);
      awardStar();
      awardSticker(stickerId(findKind, item));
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

  // ---- Stickers ----
  function allStickerItems() {
    const list = [];
    ANIMALS.forEach((a) => list.push({ id: "animal-" + a.id, color: a.color, html: `<span class="art">${artHtml(a.art)}</span>` }));
    LETTERS.forEach((a) => list.push({ id: "letter-" + a.id, color: a.color, html: letterCardHtml(a) }));
    NUMBERS.forEach((a) => list.push({ id: "number-" + a.id, color: a.color, html: numberCardHtml(a) }));
    return list;
  }
  function buildStickers() {
    const items = allStickerItems().filter((s) => hasSticker(s.id));
    const pages = Math.max(1, Math.ceil(items.length / STICKERS_PER_PAGE) || 1);
    if (stickerPage < 0) stickerPage = pages - 1;
    if (stickerPage >= pages) stickerPage = 0;
    const slice = items.slice(stickerPage * STICKERS_PER_PAGE, stickerPage * STICKERS_PER_PAGE + STICKERS_PER_PAGE);
    els.stickerGrid.innerHTML = "";
    for (let i = 0; i < STICKERS_PER_PAGE; i++) {
      const cell = document.createElement("div");
      cell.className = "sticker";
      if (slice[i]) {
        cell.style.background = slice[i].color;
        cell.innerHTML = slice[i].html;
      } else {
        cell.classList.add("is-empty");
      }
      els.stickerGrid.appendChild(cell);
    }
  }

  // ---- Parent long-press home (1.5s) ----
  (function setupParentHome() {
    const HOLD_MS = 1500;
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
        goHome();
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
    speak("hi", "Hi Leelee! Let's play!", { pitch: 1.22, rate: 0.9 });
    playYay();
    showScreen("home");
  });
  els.btnWorldAnimals.addEventListener("click", () => openWorld("animals"));
  els.btnWorldLetters.addEventListener("click", () => openWorld("letters"));
  els.btnWorldNumbers.addEventListener("click", () => openWorld("numbers"));
  els.btnExplore.addEventListener("click", () => { unlockAudio(); startExplore(); });
  els.btnFind.addEventListener("click", () => { unlockAudio(); startFind(); });
  els.btnPrev.addEventListener("click", () => { letterPage -= 1; buildLetterExplore(); });
  els.btnNext.addEventListener("click", () => { letterPage += 1; buildLetterExplore(); });
  els.btnStickers.addEventListener("click", () => {
    stickerPage = 0;
    buildStickers();
    showScreen("stickers");
  });
  els.btnStickerPrev.addEventListener("click", () => { stickerPage -= 1; buildStickers(); });
  els.btnStickerNext.addEventListener("click", () => { stickerPage += 1; buildStickers(); });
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
  document.addEventListener("touchmove", (e) => { e.preventDefault(); }, { passive: false });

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
  els.btnExplore.innerHTML = `<span class="mode-art-svg">${Art.mag()}</span>`;
  els.btnFind.innerHTML = `<span class="mode-art-svg">${Art.question()}</span>`;
  els.btnReplay.innerHTML = Art.replay();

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
  showScreen("start");
})();
