// Shared header/footer + page rendering. No frameworks, no build step.
const fmt = (n) => new Intl.NumberFormat(SITE.locale, { style: "currency", currency: SITE.currency }).format(n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = document.body.dataset.page;
const hasEmail = SITE.email && !SITE.email.endsWith("example.com");
if (!hasEmail) document.querySelectorAll(".contact-email").forEach((el) => el.remove());
const meta = (a) => [a.medium, a.size, a.place, a.year].filter(Boolean).map(esc).join(", ") + (a.verse ? ` · ${esc(a.verse)}` : "");

document.title = (document.title ? document.title + " · " : "") + SITE.artistName;

document.body.insertAdjacentHTML("afterbegin", `
  <header class="site">
    <a class="brand" href="index.html">${esc(SITE.artistName)}</a>
    <nav>
      <a href="gallery.html" class="${page === "gallery" ? "active" : ""}">Gallery</a>
      <a href="about.html" class="${page === "about" ? "active" : ""}">About & Contact</a>
    </nav>
  </header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="site">
    <div>© ${new Date().getFullYear()} ${esc(SITE.artistName)} · ${esc(SITE.city)}</div>
    <div>${SITE.beneficiaryUrl ? `<a href="${esc(SITE.beneficiaryUrl)}" rel="noopener">h.land</a>` : ""}
    ${SITE.instagram ? `<a href="${esc(SITE.instagram)}" rel="noopener">Instagram</a>` : ""}</div>
  </footer>`);

document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = SITE.artistName));
document.querySelectorAll("[data-tagline]").forEach((el) => (el.textContent = SITE.tagline));
document.querySelectorAll("[data-email]").forEach((el) => { el.textContent = SITE.email; el.href = "mailto:" + SITE.email; });

// ---------- Gallery ----------
function renderArt(container, list) {
  container.innerHTML = list.map((a) => `
    <button class="art" data-id="${a.id}" aria-label="View ${esc(a.title)}">
      <img src="${a.image}" alt="${esc(a.title)}, ${esc(a.medium)}" loading="lazy">
      <div class="caption"><strong>${esc(a.title)}</strong><span>${meta(a)}</span></div>
    </button>`).join("");
  container.querySelectorAll(".art").forEach((b) => b.addEventListener("click", () => openLightbox(b.dataset.id)));
}

function openLightbox(id) {
  const a = ARTWORKS.find((x) => x.id === id);
  let d = document.getElementById("lightbox");
  if (!d) {
    d = document.createElement("dialog");
    d.id = "lightbox";
    document.body.appendChild(d);
    d.addEventListener("click", (e) => { if (e.target === d || e.target.classList.contains("close")) d.close(); });
  }
  d.innerHTML = `<button class="close" aria-label="Close">×</button>
    <img src="${a.image}" alt="${esc(a.title)}">
    <div class="info"><strong>${esc(a.title)}</strong> · ${meta(a)}${hasEmail ? `<br><a href="mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + a.title)}" style="color:#fff">Enquire about this work</a>` : ""}</div>`;
  d.showModal();
}

const galleryEl = document.getElementById("gallery");
if (galleryEl) renderArt(galleryEl, page === "home" ? ARTWORKS.slice(0, 4) : ARTWORKS);


const benef = () => SITE.beneficiaryUrl ? `<a href="${esc(SITE.beneficiaryUrl)}" rel="noopener">${esc(SITE.beneficiary)}</a>` : esc(SITE.beneficiary);
document.querySelectorAll("[data-proceeds]").forEach((el) => (el.innerHTML = esc(SITE.proceedsNote).replace(esc(SITE.beneficiary), benef())));
document.querySelectorAll("[data-city]").forEach((el) => (el.textContent = SITE.city));

document.querySelectorAll("[data-charity]").forEach((el) => {
  el.innerHTML = `${benef()} is a registered charity${SITE.charityNo ? " (No. " + esc(SITE.charityNo) + ")" : ""}.` +
    (SITE.beneficiaryInfoUrl ? ` <a href="${esc(SITE.beneficiaryInfoUrl)}" rel="noopener">About ${esc(SITE.beneficiary)}</a>.` : "");
});

// Hero image on the home page
const hero = document.getElementById("hero-img");
if (hero) { hero.src = ARTWORKS[0].image; hero.alt = ARTWORKS[0].title; }
