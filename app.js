(function () {
  const list = document.getElementById("list");
  const sortEl = document.getElementById("sort");
  const showSoldEl = document.getElementById("showSold");
  const searchEl = document.getElementById("search");

  // Matches against name, description and contents, case-insensitive.
  const matches = (g, q) =>
    !q || [g.name, g.description, g.condition, ...(g.contents || [])]
      .some((t) => t && t.toLowerCase().includes(q));

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const hasPrice = (g) => typeof g.price === "number";
  const priceText = (g) =>
    hasPrice(g) ? "$" + g.price.toLocaleString() + " OBO" : "Make an offer";

  // Links to the contact form, with the game's name filled in when there is one.
  function contactLink(text, className, game) {
    const href = game && CONTACT.gameField
      ? `${CONTACT.url}?usp=pp_url&${CONTACT.gameField}=${encodeURIComponent(game.name)}`
      : CONTACT.url;
    return `<a class="${className}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  }

  function sorted(games) {
    const g = [...games];
    const byName = (a, b) => a.name.localeCompare(b.name);
    // Unpriced games always go last when sorting by price.
    const byPrice = (dir) => (a, b) =>
      (hasPrice(b) - hasPrice(a)) || dir * ((a.price ?? 0) - (b.price ?? 0)) || byName(a, b);
    switch (sortEl.value) {
      case "price-asc": return g.sort(byPrice(1));
      case "price-desc": return g.sort(byPrice(-1));
      default: return g.sort(byName);
    }
  }

  // A row of photos to swipe through. Arrows and a counter appear when there's more than one.
  function gallery(slides) {
    const n = slides.length;
    return `<div class="gallery">
      <div class="strip">${slides.map((s) => `<div class="slide">${s}</div>`).join("")}</div>
      ${n > 1 ? `
        <button type="button" class="nav prev" data-step="-1" aria-label="Previous photo" disabled>&#8249;</button>
        <button type="button" class="nav next" data-step="1" aria-label="Next photo">&#8250;</button>
        <span class="count">1 / ${n}</span>` : ""}
    </div>`;
  }

  const slideIndex = (strip) => Math.round(strip.scrollLeft / (strip.clientWidth || 1));

  function move(gal, step) {
    const strip = gal.querySelector(".strip");
    const last = strip.children.length - 1;
    // Quick repeat clicks count from where the last one was headed.
    const to = Math.min(last, Math.max(0, (strip.target ?? slideIndex(strip)) + step));
    strip.target = to;
    strip.scrollTo({ left: to * strip.clientWidth, behavior: "smooth" });
  }

  // Keeps the counter and arrows right however the photo was changed.
  // Scroll events don't bubble, so this listens in the capture phase.
  document.addEventListener("scroll", (e) => {
    const strip = e.target;
    if (!strip.classList?.contains("strip")) return;
    clearTimeout(strip.timer);
    strip.timer = setTimeout(() => { strip.target = undefined; }, 150);
    const gal = strip.parentElement;
    const count = gal.querySelector(".count");
    if (!count) return;
    const i = slideIndex(strip), n = strip.children.length;
    count.textContent = `${i + 1} / ${n}`;
    gal.querySelector(".prev").disabled = i === 0;
    gal.querySelector(".next").disabled = i === n - 1;
  }, true);

  document.addEventListener("click", (e) => {
    const nav = e.target.closest(".nav");
    if (nav) move(nav.closest(".gallery"), Number(nav.dataset.step));
  });

  function card(g) {
    const status = g.status || "available";
    const tags = [
      status === "sold" && '<span class="tag sold">Sold</span>',
      g.sealed && '<span class="tag sealed">Sealed</span>',
    ].filter(Boolean).join("");
    const photo = (src) =>
      `<img src="${esc(src)}" alt="${esc(g.name)}" loading="lazy"
           onerror="this.outerHTML='<div class=&quot;noimg&quot;>Photo coming soon</div>'">`;
    const shots = [g.image, ...(g.moreImages || [])].filter(Boolean).map(photo);
    const photos = `<div class="photos">
          ${shots.length ? gallery(shots) : '<div class="noimg">Photo coming soon</div>'}
        </div>`;
    const contents = g.contents?.length
      ? `<h3>Includes</h3><ul class="contents">${g.contents.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>`
      : "";
    return `
      <article class="game ${status}">
        ${photos}
        <div class="body">
          <div class="top">
            <h2>${esc(g.name)}</h2>
            <div class="badges">
              ${status === "pending" ? '<span class="hold">On hold</span>' : ""}
              <span class="price">${priceText(g)}</span>
            </div>
          </div>
          ${tags ? `<div class="tags">${tags}</div>` : ""}
          ${status === "pending"
            ? '<p class="hold-note">Someone is deciding on this one. You can still message me in case it falls through.</p>' : ""}
          ${g.facts ? `<div class="facts">${esc(g.facts)}</div>` : ""}
          ${g.condition ? `<p><strong>Condition:</strong> ${esc(g.condition)}</p>` : ""}
          ${g.description ? `<p>${esc(g.description)}</p>` : ""}
          ${contents}
          ${CONTACT.url && status !== "sold"
            ? `<p>${contactLink("Ask about this game", "button small", g)}</p>` : ""}
        </div>
      </article>`;
  }

  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const visible = GAMES.filter((g) =>
      (showSoldEl.checked || g.status !== "sold") && matches(g, q));
    const html = SECTIONS.map((s) => {
      const games = visible.filter((g) => g.section === s.id);
      if (!games.length) return "";
      return `<section><h2 class="section-title">${esc(s.title)} <span>${games.length}</span></h2>
        <div class="list">${sorted(games).map(card).join("")}</div></section>`;
    }).join("");
    list.innerHTML = html ||
      (q ? "<p>No games match that search.</p>" : "<p>Everything's gone! Thanks for looking.</p>");
  }

  const onHold = GAMES.filter((g) => g.status === "pending").length;
  const available = GAMES.filter((g) => g.status !== "sold").length - onHold;
  document.getElementById("meta").textContent =
    `${available} game${available === 1 ? "" : "s"} still available${onHold ? `, ${onHold} on hold` : ""}`;
  document.getElementById("updated").textContent = LAST_UPDATED;

  if (CONTACT.url) {
    const contact = document.getElementById("contact");
    contact.innerHTML = contactLink(CONTACT.label, "button");
    contact.hidden = false;
  }

  // Click a photo to see it full size, with the same game's other photos alongside
  let box = null;
  function closeBox() {
    box?.remove();
    box = null;
  }
  list.addEventListener("click", (e) => {
    if (e.target.tagName !== "IMG") return;
    const imgs = [...e.target.closest(".gallery").querySelectorAll("img")];
    closeBox();
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = gallery(imgs.map((i) => `<img src="${esc(i.src)}" alt="${esc(i.alt)}">`));
    box.onclick = (ev) => { if (!ev.target.closest(".nav")) closeBox(); };
    document.body.appendChild(box);
    const strip = box.querySelector(".strip");
    strip.scrollLeft = imgs.indexOf(e.target) * strip.clientWidth;
  });
  document.addEventListener("keydown", (e) => {
    if (!box) return;
    if (e.key === "Escape") closeBox();
    if (e.key === "ArrowLeft") move(box.querySelector(".gallery"), -1);
    if (e.key === "ArrowRight") move(box.querySelector(".gallery"), 1);
  });

  searchEl.addEventListener("input", render);
  sortEl.addEventListener("change", render);
  showSoldEl.addEventListener("change", render);
  render();
})();
