{
  // pos: which part stays in view when the screen crops it (across, down). phone: the same for phones
  const works = [
    { t: "Voyage (Immanuel)", m: "Paper collage and watercolour, 2023", img: "voyage", r: 1568/1582, pos: "50% 5%", v: "Immanuel, which means, God with us.", ref: "Matthew 1:23" },
    { t: "Pink Lily", m: "Watercolour, 2022", img: "pink-lily", r: 1155/1600, pos: "50% 37%", phone: "50% 72%", v: "Hide us in his home.", ref: "Psalm 27:5" },
    { t: "Yellow Field", m: "Paper collage and watercolour, 2021", img: "yellow-field", r: 1600/1228, pos: "0% 1%", v: "Let the morning bring me word of your unfailing love.", ref: "Psalm 143:8" },
    { t: "St. Neots Garden III", m: "Watercolour, 2023", img: "st-neots-garden-3", r: 1600/1307, pos: "100% 14%", v: "He will watch over your life!", ref: "Psalm 121:7" },
    { t: "St. Neots Garden", m: "Watercolour, 2023", img: "st-neots-garden", r: 1600/1346, pos: "100% 3%", v: "I will give you every place where you set foot!", ref: "Joshua 1:3" },
    { t: "Flower Dec", m: "Watercolour", img: "flower-dec", r: 1600/1131, pos: "50% 42%", v: "", ref: "" },
  ];
  // in the list of works, not in the slideshow
  const more = [{ t: "St. Neots Garden II", m: "Watercolour, 2023", img: "st-neots-garden-2", r: 1578/1276 }];
  const all = [...works, ...more];

  const $ = (id) => document.getElementById(id);
  const hero = $("top"), stage = $("stage"), panel = $("panel"), rows = $("rows"), dlg = $("whole");
  const picture = (w, extra = "") => `<img src="images/${w.img}.jpg" alt="${w.t}, ${w.m}" ${extra}>`;
  stage.innerHTML = works.map((w) => picture(w, `style="--pos:${w.pos};${w.phone ? `--phone:${w.phone}` : ""}"`)).join("");
  const slides = [...stage.children];
  rows.innerHTML = all.map((w) => `<button style="--r:${w.r.toFixed(3)}">${picture(w, 'loading="lazy"')}${w.t}<span>${w.m}</span></button>`).join("");

  let i = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, timer, swap;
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
    if (playing) timer = setTimeout(() => (document.hidden || scrollY > innerHeight * .4 || document.body.classList.contains("on-works") || dlg.open) ? wait() : show(i + 1), 8000);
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
    $("big").src = `images/${w.img}.jpg`; $("big").alt = w.t; $("bigcap").textContent = `${w.t}. ${w.m}`; dlg.showModal();
  }
  [...rows.children].forEach((b, k) => b.addEventListener("click", () => open(all[k])));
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

  show(0); clearTimeout(swap); words(); setPlaying(playing);
  if (location.hash) go(location.hash.slice(1));
}
