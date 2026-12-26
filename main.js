(async () => {
  // The artworks and texts live in data/, where Angela edits them through Pages CMS (.pages.yml).
  // no-cache: ask the server every time, so a saved change shows on the next visit
  const load = (file) => fetch(`data/${file}.json`, { cache: "no-cache" }).then((r) => r.ok ? r.json() : Promise.reject(new Error(file)));
  const texts = load("texts").catch(() => ({}));
  const list = await load("works").catch(() => []);

  // Hand-chosen crops for the front page, by picture: which part stays in view (across, down). phone: the same for phones.
  // r is the shape (width / height), so the works page can lay itself out before the pictures arrive.
  const crops = {
    "voyage.jpg": { r: 1568/1582, pos: "50% 5%" },
    "pink-lily.jpg": { r: 1155/1600, pos: "50% 37%", phone: "50% 72%" },
    "yellow-field.jpg": { r: 1600/1228, pos: "0% 1%" },
    "st-neots-garden-3.jpg": { r: 1600/1307, pos: "100% 14%" },
    "st-neots-garden.jpg": { r: 1600/1346, pos: "100% 3%" },
    "flower-dec.jpg": { r: 1600/1131, pos: "50% 42%" },
    "st-neots-garden-2.jpg": { r: 1578/1276, pos: "50% 50%" },
  };
  const places = { top: "50% 0%", middle: "50% 50%", bottom: "50% 100%" };
  const all = list.filter((w) => w && w.image).map((w) => {
    const known = crops[w.image.split("/").pop()] || {};
    // "auto": the hand-chosen crop, or the whole painting when there is none, so that no handwriting is cut off
    const crop = places[w.view] ? { pos: places[w.view] } : w.view !== "whole" && known.pos ? known : null;
    return { t: w.title || "", m: w.medium || "", v: w.verse || "", ref: w.ref || "", paper: w.kind ? w.kind === "paper" : /collage|paper/i.test(w.medium || ""), src: w.image.replace(/^\//, ""), front: w.front, r: known.r || 1.25, crop };
  });
  const chosen = all.filter((w) => w.front);
  let works = chosen.length ? chosen : all;

  const $ = (id) => document.getElementById(id);
  const hero = $("top"), stage = $("stage"), panel = $("panel"), rows = $("rows"), dlg = $("whole");
  const caption = (w, joint) => [w.t, w.m].filter(Boolean).join(joint);
  function picture(w) {
    const img = new Image();
    img.alt = caption(w, ", ");
    return img;
  }
  let slides = works.map((w) => {
    const img = picture(w);
    if (w.crop) { img.style.setProperty("--pos", w.crop.pos); if (w.crop.phone) img.style.setProperty("--phone", w.crop.phone); }
    else img.className = "whole";
    // a picture that is missing or broken drops out of the slideshow
    img.onerror = () => {
      const k = slides.indexOf(img);
      if (k < 0 || slides.length === 1) return;
      img.remove(); slides.splice(k, 1); works = works.filter((_, n) => n !== k);
      if (k < i) i--;
      show(i);
    };
    img.src = w.src;
    return img;
  });
  stage.append(...slides);
  const tile = (w) => {
    const b = document.createElement("button"), img = picture(w), m = document.createElement("span");
    b.style.setProperty("--r", w.r.toFixed(3));
    img.loading = "lazy";
    img.onload = () => { const r = img.naturalWidth / img.naturalHeight; if (Math.abs(r - w.r) > .01) b.style.setProperty("--r", r.toFixed(3)); };
    img.onerror = () => { b.hidden = true; };
    img.src = w.src;
    m.textContent = w.m;
    b.append(img, w.t, m);
    b.onclick = () => open(w);
    return b;
  };
  // the works page shows one kind at a time, with a button for each; no buttons when there is only one kind
  const kinds = [["Paper collage", all.filter((w) => w.paper)], ["Watercolour", all.filter((w) => !w.paper)]].filter(([, group]) => group.length);
  const parts = kinds.map(([name, group]) => {
    const row = document.createElement("div"), b = document.createElement("button");
    row.className = "rows";
    row.append(...group.map(tile));
    const word = new Image();
    word.src = `images/cut-${name.toLowerCase().replace(" ", "-")}.png`; word.alt = name; word.className = "cut";
    b.append(word);
    b.onclick = () => pick(b);
    return { row, b };
  });
  function pick(b) {
    for (const p of parts) { p.row.hidden = p.b !== b; p.b.ariaPressed = p.b === b; }
  }
  rows.append(...parts.map((p) => p.row));
  if (parts.length > 1) {
    const mark = (name) => { const img = new Image(); img.src = `images/cut-${name}.png`; img.alt = ""; img.className = name; return img; };
    $("kinds").append(mark("arrow"), parts[0].b, mark("line"), parts[1].b);
  }
  if (parts.length) pick(parts[0].b);

  let i = 0, pace = 8000, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, timer, swap;
  function words() {
    const w = works[i];
    $("line").textContent = w.v;
    $("ref").textContent = w.ref;
    $("work").textContent = w.t;
    $("count").textContent = `${i + 1} / ${works.length}`;
    panel.classList.remove("swap");
  }
  function show(n) {
    i = (n + works.length) % works.length;
    slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.ariaHidden = k !== i; });
    panel.classList.add("swap");
    clearTimeout(swap); swap = setTimeout(words, 350);
    wait();
  }
  function wait() {
    clearTimeout(timer);
    // hold still while someone is reading further down the page
    if (playing) timer = setTimeout(() => (document.hidden || scrollY > innerHeight * .4 || document.body.classList.contains("on-works") || dlg.open) ? wait() : show(i + 1), pace);
  }
  function setPlaying(on) {
    playing = on;
    $("play").setAttribute("aria-label", on ? "Pause slideshow" : "Play slideshow");
    $("play").innerHTML = `<svg viewBox="0 0 24 24"><path d="${on ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z"}"/></svg>`;
    wait();
  }
  const turn = (step) => show(i + step);
  $("prev").onclick = () => turn(-1);
  $("next").onclick = () => turn(1);
  $("play").onclick = () => setPlaying(!playing);
  addEventListener("keydown", (e) => {
    if (dlg.open || scrollY > hero.offsetHeight || document.body.classList.contains("on-works")) return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });
  let x0 = 0, swiped = false;
  stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; swiped = false; }, { passive: true });
  stage.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) { swiped = true; turn(dx < 0 ? 1 : -1); } });

  function open(w) {
    $("big").src = w.src; $("big").alt = w.t; $("bigcap").textContent = caption(w, ". "); dlg.showModal();
  }
  stage.addEventListener("click", () => { if (!swiped) open(works[i]); });
  $("shut").onclick = () => dlg.close();

  // Works is a page of its own; About, h.land and Contact are further down the front page
  function go(id) {
    const onWorks = id === "works";
    document.body.classList.toggle("on-works", onWorks);
    document.querySelectorAll("nav a").forEach((a) => a.toggleAttribute("aria-current", onWorks && a.hash === "#works"));
    const target = !onWorks && id && id !== "top" && $(id);
    target ? target.scrollIntoView() : scrollTo({ top: 0, behavior: onWorks ? "instant" : "auto" });
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); history.pushState(null, "", a.hash); go(a.hash.slice(1));
  }));
  addEventListener("popstate", () => go(location.hash.slice(1)));

  if (works.length) { show(0); clearTimeout(swap); words(); setPlaying(playing); }

  // the texts for About, h.land and Contact; each line becomes a paragraph
  const t = await texts;
  pace = (Number(t.seconds) || 8) * 1000;
  for (const id of ["about", "hland", "contact"]) {
    const box = $(`${id}-text`);
    if (typeof t[id] !== "string") continue;
    box.replaceChildren(...t[id].split(/\n+/).filter((l) => l.trim()).map((l) => {
      const p = document.createElement("p");
      p.textContent = l.trim().replace("Angela @ h.land", "Angela\u00a0@\u00a0h.land"); // her signature stays on one line
      return p;
    }));
  }
  if (t.email) {
    const p = document.createElement("p"), a = document.createElement("a");
    a.href = `mailto:${t.email.trim()}`; a.textContent = t.email.trim();
    p.append(a); $("contact-text").append(p);
  }
  if (location.hash) go(location.hash.slice(1));
})();
