/* Leelee's World v2 — extra activities */
(() => {
  "use strict";
  const L = () => window.Leelee;
  const Art = window.LeeleeArt;

  const FOOD = {
    cow: { art: "hay", home: "barn" },
    dog: { art: "bone", home: "doghouse" },
    cat: { art: "fish", home: "cushion" },
    duck: { art: "bread", home: "pond" },
    pig: { art: "corn", home: "barn" },
    sheep: { art: "hay", home: "barn" },
    horse: { art: "apple", home: "barn" },
    lion: { art: "steak", home: "cave" },
    elephant: { art: "peanut", home: "cave" },
    monkey: { art: "banana", home: "tree" },
    frog: { art: "fly", home: "pond" },
    chicken: { art: "corn", home: "coop" },
  };

  const HOME_LIST = ["barn", "doghouse", "pond", "cave", "tree", "coop", "cushion"];
  const FOOD_LIST = ["hay", "bone", "fish", "bread", "corn", "apple", "steak", "peanut", "banana", "fly"];
  const BALLOON_COLORS = ["#ff6b6b", "#ffd23f", "#6bcb77", "#4d96ff", "#ff85a1", "#c77dff", "#ff9f1c"];

  function art(name) {
    if (name === "tree") return Art.tree();
    if (name === "apple") return Art.apple();
    const fn = Art[name];
    return fn ? fn() : "";
  }

  function stage() { return L().els.playStage; }

  let lastPlay = { name: "help", kind: "letters" };

  function beginPlay(activity, kind) {
    const api = L();
    api.unlockAudio();
    api.lastActivity = activity;
    lastPlay = { name: activity, kind: kind || lastPlay.kind };
    api.sessionWins = 0;
    api.showScreen("play");
    if (api.els.playLeo) api.els.playLeo.innerHTML = Art.mascot();
  }

  function winRound(opts) {
    const api = L();
    api.awardStar();
    api.playSfx("fanfare");
    api.burstConfetti();
    api.leoTalk();
    return api.addWin(opts);
  }

  function T(id, fallback) {
    return (window.Leelee && Leelee.line) ? Leelee.line(id, fallback) : (fallback || "");
  }

  // ---- World menu ----
  function buildWorldGrid(world) {
    const api = L();
    const grid = api.els.worldGrid;
    if (!grid) return;
    const cards = world === "animals" ? [
      { id: "explore", art: Art.mag(), aria: "Explore", run: () => api.startExplore() },
      { id: "find", art: Art.question(), aria: "Find it", run: () => api.startFind() },
      { id: "feed", art: art("bone"), aria: "Feed and home", run: () => startHelp() },
      { id: "peek", art: art("bush"), aria: "Peekaboo", run: () => startPeek() },
    ] : world === "letters" ? [
      { id: "explore", art: Art.mag(), aria: "Explore", run: () => api.startExplore() },
      { id: "find", art: Art.question(), aria: "Find it", run: () => api.startFind() },
      { id: "balloons", art: Art.balloon("#ff6b6b"), aria: "Balloons", run: () => startBalloons("letters") },
      { id: "trace", art: Art.letter("A", "#c1121f"), aria: "Trace", run: () => startTrace("letters") },
    ] : [
      { id: "explore", art: Art.mag(), aria: "Count", run: () => api.startExplore() },
      { id: "find", art: Art.question(), aria: "Find it", run: () => api.startFind() },
      { id: "balloons", art: Art.balloon("#4d96ff"), aria: "Balloons", run: () => startBalloons("numbers") },
      { id: "trace", art: Art.letter("3", "#3ea016"), aria: "Trace", run: () => startTrace("numbers") },
    ];
    const colors = ["#d8f5c8", "#d9f0ff", "#ffe3c2", "#e0d4ff"];
    grid.innerHTML = "";
    cards.forEach((c, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-card";
      btn.style.background = "linear-gradient(180deg, #fffef8, " + colors[i] + ")";
      btn.setAttribute("aria-label", c.aria);
      btn.innerHTML = '<span class="mode-art-svg">' + c.art + "</span>";
      const talkId = (world === "animals" ? {
        explore: "game-explore-animals", find: "game-find-animals", feed: "game-feed", peek: "game-peek"
      } : world === "letters" ? {
        explore: "game-explore-letters", find: "game-find-letters", balloons: "game-balloons-letters", trace: "game-trace-letters"
      } : {
        explore: "game-explore-numbers", find: "game-find-numbers", balloons: "game-balloons-numbers", trace: "game-trace-numbers"
      })[c.id];
      if (talkId) {
        btn.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse") return;
          api.speakLine(talkId);
          api.leoTalk();
        });
      }
      btn.addEventListener("click", () => { api.playSfx("pop"); c.run(); });
      grid.appendChild(btn);
    });
  }

  // ---- Drag helpers ----
  function hits(el, cx, cy, pad) {
    if (!el || cx == null || cy == null) return false;
    const r = el.getBoundingClientRect();
    const p = pad == null ? 48 : pad;
    return cx > r.left - p && cx < r.right + p && cy > r.top - p && cy < r.bottom + p;
  }

  function makeDraggable(el, onDrop) {
    let ox = 0, oy = 0, dragging = false, lastX = 0, lastY = 0;
    const home = { parent: null, next: null };
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      if (window.Leelee) Leelee.busy = true;
      home.parent = el.parentNode;
      home.next = el.nextSibling;
      const r = el.getBoundingClientRect();
      ox = e.clientX - r.left; oy = e.clientY - r.top;
      lastX = e.clientX; lastY = e.clientY;
      el.classList.add("is-dragging");
      el.style.position = "fixed";
      el.style.left = r.left + "px";
      el.style.top = r.top + "px";
      el.style.width = r.width + "px";
      el.style.height = r.height + "px";
      el.style.zIndex = "25";
      document.body.appendChild(el);
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      lastX = e.clientX; lastY = e.clientY;
      el.style.left = (e.clientX - ox) + "px";
      el.style.top = (e.clientY - oy) + "px";
      const over = document.elementFromPoint(e.clientX, e.clientY);
      document.querySelectorAll(".drop-target").forEach((t) => {
        const hit = !!(over && (t === over || t.contains(over))) || hits(t, e.clientX, e.clientY, 48);
        t.classList.toggle("is-over", hit);
      });
    });
    function returnHome() {
      el.style.position = "";
      el.style.left = "";
      el.style.top = "";
      el.style.width = "";
      el.style.height = "";
      el.style.zIndex = "";
      const parent = home.parent;
      if (!parent) return;
      if (home.next && home.next.parentNode === parent) parent.insertBefore(el, home.next);
      else parent.appendChild(el);
    }
    function end(e) {
      if (!dragging) return;
      dragging = false;
      if (window.Leelee) Leelee.busy = false;
      el.classList.remove("is-dragging");
      document.querySelectorAll(".drop-target").forEach((t) => t.classList.remove("is-over"));
      const x = (e && e.clientX) || lastX;
      const y = (e && e.clientY) || lastY;
      let result;
      try { result = onDrop(x, y, el); } catch (err) { result = "return"; }
      if (result === "keep") return;
      returnHome();
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  function underPoint(x, y, selector) {
    const stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [document.elementFromPoint(x, y)];
    for (let i = 0; i < stack.length; i++) {
      const n = stack[i] && stack[i].closest && stack[i].closest(selector);
      if (n) return n;
    }
    return null;
  }

  // ---- Feed / put in home (alternating 3-round session) ----
  function startHelp() {
    beginPlay("help");
    nextHelpRound();
  }

  function nextHelpRound() {
    const api = L();
    const feed = api.sessionWins % 2 === 0;
    if (feed) buildFeedRound();
    else buildHomeRound();
  }

  function buildFeedRound() {
    const api = L();
    const animal = api.shuffle(api.ANIMALS.slice())[0];
    const need = FOOD[animal.id].art;
    const choices = [need];
    api.shuffle(FOOD_LIST.filter((f) => f !== need)).slice(0, 2).forEach((f) => choices.push(f));
    api.shuffle(choices);
    const st = stage();
    st.innerHTML = "";
    const layout = document.createElement("div");
    layout.className = "drag-layout";
    const target = document.createElement("div");
    target.className = "drop-target";
    target.dataset.accept = need;
    target.style.background = animal.color;
    target.innerHTML = '<span class="art">' + api.artHtml(animal.art) + "</span>";
    const row = document.createElement("div");
    row.className = "drag-row";
    choices.forEach((f) => {
      const item = document.createElement("div");
      item.className = "drag-item";
      item.dataset.id = f;
      item.innerHTML = '<span class="art">' + art(f) + "</span>";
      row.appendChild(item);
      makeDraggable(item, (x, y, el) => onFoodDrop(el, target, animal, x, y));
    });
    layout.appendChild(target);
    layout.appendChild(row);
    st.appendChild(layout);
    const right = row.querySelector('.drag-item[data-id="' + need + '"]');
    api.setHint({
      introId: "intro-feed-" + animal.id,
      introText: T("intro-feed-" + animal.id, "Let's feed the animals! The animals are hungry. Drag the food to the " + animal.name + "."),
      shortId: "drag-food-" + animal.id,
      shortText: T("drag-food-" + animal.id, "Drag the food to the " + animal.name + "."),
      longId: "drag-food-long-" + animal.id,
      longText: T("drag-food-long-" + animal.id),
      el: right,
      toEl: target,
      gesture: "drag"
    });
  }

  function onFoodDrop(el, target, animal, x, y) {
    const api = L();
    const er = el.getBoundingClientRect();
    const cx = (x != null ? x : er.left + er.width / 2);
    const cy = (y != null ? y : er.top + er.height / 2);
    const hit = hits(target, cx, cy, 56);
    if (!hit) return "return";
    if (el.dataset.id !== target.dataset.accept) {
      api.playSfx("boing");
      target.classList.add("is-wiggle");
      setTimeout(() => target.classList.remove("is-wiggle"), 500);
      const thats = "thats-food-" + el.dataset.id;
      const want = "want-food-" + animal.id;
      api.setHint({
        introId: [thats, want],
        introText: (T(thats) + " " + T(want)).trim(),
        shortId: "drag-food-" + animal.id,
        shortText: T("drag-food-" + animal.id),
        longId: "drag-food-long-" + animal.id,
        longText: T("drag-food-long-" + animal.id),
        el: document.querySelector('.drag-item[data-id="' + target.dataset.accept + '"]'),
        toEl: target,
        gesture: "drag"
      });
      return "return";
    }
    api.clearHint();
    api.playSfx("plop");
    api.playAnimalSfx(animal.id);
    api.awardSticker("animal-" + animal.id);
    el.remove();
    target.classList.add("is-yay");
    api.floatHeart(target);
    api.speakLine("yay-feed-" + animal.id, "Yummy! The " + animal.name.toLowerCase() + " loves it!");
    const finishing = api.sessionWins + 1 >= api.SESSION_GOAL;
    const wins = winRound({ celebrateAfter: finishing ? 1800 : 0 });
    if (wins < api.SESSION_GOAL) { const gen = api.navGen; setTimeout(() => { if (L().navGen !== gen) return; nextHelpRound(); }, 1600); }
    return "keep";
  }

  function buildHomeRound() {
    const api = L();
    const animal = api.shuffle(api.ANIMALS.slice())[0];
    const need = FOOD[animal.id].home;
    const choices = [need];
    api.shuffle(HOME_LIST.filter((h) => h !== need)).slice(0, 2).forEach((h) => choices.push(h));
    api.shuffle(choices);
    const st = stage();
    st.innerHTML = "";
    const layout = document.createElement("div");
    layout.className = "drag-layout";
    const row = document.createElement("div");
    row.className = "drag-row";
    choices.forEach((h) => {
      const t = document.createElement("div");
      t.className = "drop-target";
      t.dataset.accept = h;
      t.innerHTML = '<span class="art">' + art(h) + "</span>";
      row.appendChild(t);
    });
    const item = document.createElement("div");
    item.className = "drag-item";
    item.style.background = animal.color;
    item.dataset.id = need;
    item.innerHTML = '<span class="art">' + api.artHtml(animal.art) + "</span>";
    layout.appendChild(row);
    layout.appendChild(item);
    makeDraggable(item, (x, y, el) => onHomeDrop(el, animal, need, x, y));
    st.appendChild(layout);
    const homeEl = row.querySelector('.drop-target[data-accept="' + need + '"]');
    api.setHint({
      introId: "intro-home-" + animal.id,
      introText: T("intro-home-" + animal.id, "Let's take the animals home! Drag the " + animal.name + " to its home."),
      shortId: "put-home-" + animal.id,
      shortText: T("put-home-" + animal.id, "Drag the " + animal.name + " to its home."),
      longId: "put-home-long-" + animal.id,
      longText: T("put-home-long-" + animal.id),
      el: item,
      toEl: homeEl,
      gesture: "drag"
    });
  }

  function onHomeDrop(el, animal, need, x, y) {
    const api = L();
    const er = el.getBoundingClientRect();
    const cx = (x != null ? x : (er.left + er.right) / 2);
    const cy = (y != null ? y : (er.top + er.bottom) / 2);
    let t = underPoint(cx, cy, ".drop-target");
    if (!t) {
      const pads = document.querySelectorAll(".drop-target");
      for (let i = 0; i < pads.length; i++) {
        if (hits(pads[i], cx, cy, 56)) { t = pads[i]; break; }
      }
    }
    if (!t) return "return";
    if (t.dataset.accept !== need) {
      api.playSfx("boing");
      t.classList.add("is-wiggle");
      setTimeout(() => t.classList.remove("is-wiggle"), 500);
      const thats = "thats-home-" + t.dataset.accept;
      const want = "want-home-" + animal.id;
      api.setHint({
        introId: [thats, want],
        introText: (T(thats) + " " + T(want)).trim(),
        shortId: "put-home-" + animal.id,
        shortText: T("put-home-" + animal.id),
        longId: "put-home-long-" + animal.id,
        longText: T("put-home-long-" + animal.id),
        el: el,
        toEl: document.querySelector('.drop-target[data-accept="' + need + '"]'),
        gesture: "drag"
      });
      return "return";
    }
    api.clearHint();
    api.playSfx("plop");
    api.playAnimalSfx(animal.id);
    api.awardSticker("animal-" + animal.id);
    t.style.background = animal.color;
    t.appendChild(document.createElement("span")).innerHTML = "";
    el.remove();
    api.floatHeart(t);
    api.speakLine("yay-home-" + animal.id, "Home sweet home! The " + animal.name.toLowerCase() + " is happy.");
    const finishing = api.sessionWins + 1 >= api.SESSION_GOAL;
    const wins = winRound({ celebrateAfter: finishing ? 1800 : 0 });
    if (wins < api.SESSION_GOAL) { const gen = api.navGen; setTimeout(() => { if (L().navGen !== gen) return; nextHelpRound(); }, 1600); }
    return "keep";
  }

  // ---- Peekaboo ----
  function startPeek() {
    beginPlay("peek");
    nextPeekRound();
  }
  function nextPeekRound() {
    const api = L();
    const animal = api.shuffle(api.ANIMALS.slice())[0];
    const hideAt = Math.floor(Math.random() * 3);
    const st = stage();
    st.innerHTML = "";
    const row = document.createElement("div");
    row.className = "peek-row";
    for (let i = 0; i < 3; i++) {
      const door = document.createElement("button");
      door.type = "button";
      door.className = "peek-door";
      door.dataset.i = String(i);
      if (i === hideAt) {
        door.dataset.id = animal.id;
        const hid = document.createElement("div");
        hid.className = "hid";
        hid.innerHTML = api.artHtml(animal.art);
        door.appendChild(hid);
      }
      const bush = document.createElement("div");
      bush.className = "bush";
      bush.innerHTML = art("bush");
      door.appendChild(bush);
      door.addEventListener("click", () => onPeek(door, animal, hideAt));
      row.appendChild(door);
    }
    st.appendChild(row);
    const hintDoor = row.children[hideAt];
    api.setHint({
      introId: "intro-peek-" + animal.id,
      introText: T("intro-peek-" + animal.id, "Let's play peekaboo! The " + animal.name.toLowerCase() + " is hiding. Tap a bush to look!"),
      shortId: "peek-short-" + animal.id,
      shortText: T("peek-short-" + animal.id, "Tap a bush. Find the " + animal.name.toLowerCase() + "!"),
      longId: "peek-long-" + animal.id,
      longText: T("peek-long-" + animal.id),
      el: hintDoor,
      gesture: "tap"
    });
  }
  function onPeek(door, animal, hideAt) {
    const api = L();
    if (door.classList.contains("is-found")) return;
    const i = Number(door.dataset.i);
    if (i !== hideAt) {
      api.playSfx("boing");
      door.classList.remove("is-wrong");
      void door.offsetWidth;
      door.classList.add("is-wrong");
      api.setHint({
        introId: ["peek-empty", "peek-still-" + animal.id],
        introText: (T("peek-empty") + " " + T("peek-still-" + animal.id)).trim(),
        shortId: "peek-short-" + animal.id,
        shortText: T("peek-short-" + animal.id),
        longId: "peek-long-" + animal.id,
        longText: T("peek-long-" + animal.id),
        el: door.parentNode.children[hideAt],
        gesture: "tap"
      });
      return;
    }
    api.clearHint();
    door.classList.add("is-found");
    api.playSfx("sparkle");
    api.playAnimalSfx(animal.id);
    api.speakLine("yay-peek-" + animal.id, "Peekaboo! I found you! It's the " + animal.name.toLowerCase() + "!");
    api.awardSticker("animal-" + animal.id);
    api.floatHeart(door);
    const finishing = api.sessionWins + 1 >= api.SESSION_GOAL;
    const wins = winRound({ celebrateAfter: finishing ? 1800 : 0 });
    if (wins < api.SESSION_GOAL) { const gen = api.navGen; setTimeout(() => { if (L().navGen !== gen) return; nextPeekRound(); }, 1600); }
  }

  // ---- Balloons ----
  function startBalloons(kind) {
    beginPlay("balloons", kind);
    nextBalloonRound(kind);
  }
  function nextBalloonRound(kind) {
    const api = L();
    const st = stage();
    st.innerHTML = "";
    const sky = document.createElement("div");
    sky.className = "balloon-sky";
    let target, label, popId, popLongId, popText, popLong, isAll, introKind;
    if (kind === "letters") {
      target = api.shuffle(api.LETTERS.slice())[0];
      label = target.letter;
      isAll = Math.random() < 0.35;
      introKind = "intro-pop-letters";
      popId = isAll ? "pop-the-balloons" : "pop-letter-" + target.id;
      popLongId = isAll ? "pop-all-long" : "pop-letter-long-" + target.id;
      popText = T(popId, isAll ? "Pop all the balloons!" : "Pop the " + target.letter + " balloons!");
      popLong = T(popLongId, popText);
    } else {
      target = api.shuffle(api.NUMBERS.slice())[0];
      label = String(target.n);
      isAll = Math.random() < 0.35;
      introKind = "intro-pop-numbers";
      popId = isAll ? "pop-the-balloons" : "pop-number-" + target.n;
      popLongId = isAll ? "pop-all-long" : "pop-number-long-" + target.n;
      popText = T(popId, isAll ? "Pop all the balloons!" : "Pop the " + target.word + " balloons!");
      popLong = T(popLongId, popText);
    }
    const others = kind === "letters"
      ? api.shuffle(api.LETTERS.filter((x) => x.id !== target.id)).slice(0, 4)
      : api.shuffle(api.NUMBERS.filter((x) => x.id !== target.id)).slice(0, 4);
    let pack = [];
    if (isAll) {
      pack = api.shuffle([target].concat(others)).slice(0, 5);
    } else {
      pack = [target, target, target].concat(others.slice(0, 2));
      api.shuffle(pack);
    }
    let left = pack.filter((p) => isAll || p.id === target.id).length;
    pack.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "balloon-item";
      const color = BALLOON_COLORS[idx % BALLOON_COLORS.length];
      const glyph = kind === "letters" ? item.letter : String(item.n);
      btn.innerHTML = '<span class="glyph">' + glyph + "</span>" + Art.balloon(color);
      btn.dataset.id = item.id;
      btn.dataset.want = (isAll || item.id === target.id) ? "1" : "0";
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      btn.style.left = (6 + col * 18) + "%";
      btn.style.bottom = (6 + row * 30 + (col % 2) * 10) + "%";
      btn.style.animationDelay = (idx * 0.22) + "s";
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-pop")) return;
        const want = btn.dataset.want === "1";
        if (!want) {
          api.playSfx("boing");
          btn.style.animation = "none";
          void btn.offsetWidth;
          btn.style.animation = "";
          const thats = kind === "letters" ? "thats-letter-" + item.id : "thats-number-" + item.n;
          const wantId = isAll ? "pop-the-balloons" : (kind === "letters" ? "want-letter-" + target.id : "want-number-" + target.n);
          const right = sky.querySelector('.balloon-item[data-want="1"]:not(.is-pop)');
          api.setHint({
            introId: [thats, wantId],
            introText: (T(thats) + " " + T(wantId, popText)).trim(),
            shortId: popId,
            shortText: popText,
            longId: popLongId,
            longText: popLong,
            el: right,
            gesture: "tap"
          });
          return;
        }
        btn.classList.add("is-pop");
        api.playSfx("balloon");
        if (kind === "letters") api.speakLine("letter-" + item.id, item.letter + " is for " + item.word + "!");
        else api.speakLine("number-" + item.n, item.word + "!");
        left -= 1;
        if (left <= 0) {
          api.clearHint();
          if (kind === "letters") api.awardSticker("letter-" + target.id);
          else api.awardSticker("number-" + target.id);
          const yayId = isAll ? "yay-pop-all" : (kind === "letters" ? "yay-pop-letter-" + target.id : "yay-pop-number-" + target.n);
          api.speakLine(yayId, "Yay! You popped all the balloons!");
          const finishing = api.sessionWins + 1 >= api.SESSION_GOAL;
          const wins = winRound({ celebrateAfter: finishing ? 1800 : 0 });
          if (wins < api.SESSION_GOAL) { const gen = api.navGen; setTimeout(() => { if (L().navGen !== gen) return; nextBalloonRound(kind); }, 1600); }
        } else {
          const right = sky.querySelector('.balloon-item[data-want="1"]:not(.is-pop)');
          api.setHint({
            speakNow: false,
            shortId: popId,
            shortText: popText,
            longId: popLongId,
            longText: popLong,
            el: right,
            gesture: "tap"
          });
        }
      });
      sky.appendChild(btn);
    });
    st.appendChild(sky);
    const firstRound = api.sessionWins === 0;
    const introIds = firstRound ? [introKind, popId] : [popId];
    const introText = firstRound ? (T(introKind) + " " + popText).trim() : popText;
    api.setHint({
      introId: introIds,
      introText: introText,
      shortId: popId,
      shortText: popText,
      longId: popLongId,
      longText: popLong,
      el: sky.querySelector('.balloon-item[data-want="1"]'),
      gesture: "tap"
    });
  }

  // ---- Tracing ----
  const TRACE_LETTERS = {
    I: [[50,16],[50,84]],
    L: [[24,16],[24,84],[82,84]],
    T: [[18,20],[82,20],[50,20],[50,86]],
    H: [[24,16],[24,84],[24,50],[76,50],[76,16],[76,84]],
    O: circlePath(50, 50, 32, 24),
    U: [[22,18],[22,70],[30,84],[50,90],[70,84],[78,70],[78,18]],
    C: [[78,28],[68,18],[50,14],[32,18],[22,32],[20,50],[22,68],[32,82],[50,86],[68,82],[78,72]],
    S: [[76,28],[64,16],[46,14],[30,22],[24,36],[36,48],[62,54],[76,66],[70,80],[50,88],[30,82],[24,72]],
    A: [[20,86],[50,16],[80,86],[65,56],[35,56]],
    V: [[18,16],[50,86],[82,16]],
    X: [[22,18],[78,82],[50,50],[78,18],[22,82]],
    E: [[78,16],[24,16],[24,50],[64,50],[24,50],[24,84],[78,84]],
  };
  const TRACE_NUMBERS = {
    1: [[50,16],[50,86]],
    2: [[24,30],[36,16],[64,16],[80,30],[70,50],[40,68],[22,86],[80,86]],
    3: [[24,24],[40,14],[68,16],[80,30],[60,48],[78,62],[70,82],[44,90],[24,78]],
    4: [[66,16],[24,62],[82,62],[66,16],[66,88]],
    5: [[76,16],[28,16],[24,48],[60,42],[80,58],[74,80],[48,90],[24,78]],
    7: [[20,18],[82,18],[48,88]],
    8: [[50,14],[30,26],[28,42],[50,50],[72,60],[70,80],[50,90],[28,80],[28,62],[50,50],[70,40],[70,24],[50,14]],
    0: circlePath(50, 50, 28, 22),
  };
  function circlePath(cx, cy, rx, n) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * rx * 1.15]);
    }
    return pts;
  }

  function startTrace(kind) {
    beginPlay("trace", kind);
    nextTraceRound(kind);
  }
  function nextTraceRound(kind) {
    const api = L();
    let key, item, pts, speakId, speakText, introId, longId, yayId;
    if (kind === "letters") {
      const keys = Object.keys(TRACE_LETTERS);
      key = keys[Math.floor(Math.random() * keys.length)];
      pts = TRACE_LETTERS[key];
      item = api.LETTERS.filter((l) => l.letter === key)[0] || { id: key.toLowerCase(), letter: key };
      speakId = "trace-letter-" + item.id;
      speakText = T(speakId, "Start at the green dot. Trace the letter " + key + ".");
      introId = "intro-trace-letter-" + item.id;
      longId = "trace-letter-long-" + item.id;
      yayId = "yay-trace-letter-" + item.id;
    } else {
      const keys = Object.keys(TRACE_NUMBERS);
      key = keys[Math.floor(Math.random() * keys.length)];
      pts = TRACE_NUMBERS[key];
      item = api.NUMBERS.filter((n) => String(n.n) === key)[0] || { id: key, n: Number(key), word: key };
      speakId = "trace-number-" + item.id;
      speakText = T(speakId, "Start at the green dot. Trace the number " + key + ".");
      introId = "intro-trace-number-" + item.id;
      longId = "trace-number-long-" + item.id;
      yayId = "yay-trace-number-" + item.id;
    }
    const st = stage();
    st.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "trace-wrap";
    const board = document.createElement("div");
    board.className = "trace-board";
    const guide = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    guide.setAttribute("class", "trace-guide");
    guide.setAttribute("viewBox", "0 0 100 100");
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join(" ");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#c8c0b0");
    path.setAttribute("stroke-width", "7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("stroke-dasharray", "3 5");
    const start = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    start.setAttribute("cx", pts[0][0]);
    start.setAttribute("cy", pts[0][1]);
    start.setAttribute("r", "5");
    start.setAttribute("fill", "#3ea016");
    guide.appendChild(path);
    guide.appendChild(start);
    const canvas = document.createElement("canvas");
    board.appendChild(guide);
    board.appendChild(canvas);
    wrap.appendChild(board);
    st.appendChild(wrap);
    setupTrace(board, canvas, pts, () => {
      api.clearHint();
      api.playSfx("sparkle");
      if (kind === "letters") api.awardSticker("letter-" + item.id);
      else api.awardSticker("number-" + item.id);
      api.speakLine(yayId, T(yayId, "Beautiful! You did it!"));
      const finishing = api.sessionWins + 1 >= api.SESSION_GOAL;
      const wins = winRound({ celebrateAfter: finishing ? 1800 : 0 });
      if (wins < api.SESSION_GOAL) { const gen = api.navGen; setTimeout(() => { if (L().navGen !== gen) return; nextTraceRound(kind); }, 1600); }
    });
    api.setHint({
      introId: introId,
      introText: T(introId, "Let's trace! Use one finger to follow the dotted line. Start at the big green dot."),
      shortId: speakId,
      shortText: speakText,
      longId: longId,
      longText: T(longId, speakText),
      el: board,
      gesture: "drag"
    });
  }

  function setupTrace(board, canvas, pts, onDone) {
    let done = false;
    const hit = new Array(pts.length).fill(false);
    hit[0] = true;
    const ctx = canvas.getContext("2d");
    function size() {
      const r = board.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      canvas.style.width = r.width + "px";
      canvas.style.height = r.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#5cc02a";
      ctx.lineWidth = Math.max(10, r.width * 0.045);
    }
    size();
    let drawing = false, last = null;
    function toXY(e) {
      const r = board.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, r: r };
    }
    function consider(x, y, r) {
      const px = (x / r.width) * 100;
      const py = (y / r.height) * 100;
      const radius = 16;
      for (let i = 0; i < pts.length; i++) {
        const dx = px - pts[i][0], dy = py - pts[i][1];
        if (dx * dx + dy * dy <= radius * radius) hit[i] = true;
      }
      const covered = hit.filter(Boolean).length / hit.length;
      if (!done && covered >= 0.82) {
        done = true;
        onDone();
      }
    }
    board.addEventListener("pointerdown", (e) => {
      if (done) return;
      e.preventDefault();
      drawing = true;
      last = toXY(e);
      try { board.setPointerCapture(e.pointerId); } catch (_) {}
      consider(last.x, last.y, last.r);
    });
    board.addEventListener("pointermove", (e) => {
      if (!drawing || done) return;
      const p = toXY(e);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      consider(p.x, p.y, p.r);
    });
    function end() { drawing = false; }
    board.addEventListener("pointerup", end);
    board.addEventListener("pointercancel", end);
  }

  function replay() {
    if (lastPlay.name === "help") startHelp();
    else if (lastPlay.name === "peek") startPeek();
    else if (lastPlay.name === "balloons") startBalloons(lastPlay.kind || "letters");
    else if (lastPlay.name === "trace") startTrace(lastPlay.kind || "letters");
    else if (window.Leelee) window.Leelee.showScreen("world");
  }

  window.LeeleePlay = {
    buildWorldGrid: buildWorldGrid,
    startHelp: startHelp,
    startPeek: startPeek,
    startBalloons: startBalloons,
    startTrace: startTrace,
    replay: replay,
  };
})();
