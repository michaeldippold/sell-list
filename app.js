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

  function card(g) {
    const status = g.status || "available";
    const tags = [
      status === "sold" && '<span class="tag sold">Sold</span>',
      status === "pending" && '<span class="tag pending">Pending</span>',
      g.sealed && '<span class="tag sealed">Sealed</span>',
    ].filter(Boolean).join("");
    const photo = (src) =>
      `<img src="${esc(src)}" alt="${esc(g.name)}" loading="lazy"
           onerror="this.outerHTML='<div class=&quot;noimg&quot;>Photo coming soon</div>'">`;
    const more = g.moreImages?.length
      ? `<div class="more">${g.moreImages.map(photo).join("")}</div>` : "";
    const photos = `<div class="photos">
          ${g.image ? photo(g.image) : '<div class="noimg">Photo coming soon</div>'}
          ${more}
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
            <span class="price">${priceText(g)}</span>
          </div>
          ${tags ? `<div class="tags">${tags}</div>` : ""}
          ${g.facts ? `<div class="facts">${esc(g.facts)}</div>` : ""}
          ${g.condition ? `<p><strong>Condition:</strong> ${esc(g.condition)}</p>` : ""}
          ${g.description ? `<p>${esc(g.description)}</p>` : ""}
          ${contents}
          ${CONTACT.url && status !== "sold"
            ? `<p>${contactLink("Ask about this game", "ask", g)}</p>` : ""}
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

  const available = GAMES.filter((g) => g.status !== "sold").length;
  document.getElementById("meta").textContent =
    `${available} game${available === 1 ? "" : "s"} still available`;
  document.getElementById("updated").textContent = LAST_UPDATED;

  if (CONTACT.url) {
    const contact = document.getElementById("contact");
    contact.innerHTML = contactLink(CONTACT.label, "button");
    contact.hidden = false;
  }

  // Click a photo to see it full size
  list.addEventListener("click", (e) => {
    if (e.target.tagName !== "IMG") return;
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<img src="${e.target.src}" alt="">`;
    box.onclick = () => box.remove();
    document.body.appendChild(box);
  });

  searchEl.addEventListener("input", render);
  sortEl.addEventListener("change", render);
  showSoldEl.addEventListener("change", render);
  render();
})();
