(() => {
  let hideTimer = null;

  function buildCard(azkar) {
    const existing = document.getElementById("azkarfx-card");
    if (existing) existing.remove();

    const card = document.createElement("div");
    card.id = "azkarfx-card";
    card.innerHTML = `
      <div class="azkarfx-close" title="Dismiss">&times;</div>
      <div class="azkarfx-arabic">${azkar.arabic}</div>
      <div class="azkarfx-translit">${azkar.translit}</div>
      <div class="azkarfx-meaning">${azkar.meaning}</div>
      <div class="azkarfx-bar"><div class="azkarfx-bar-fill"></div></div>
    `;

    document.documentElement.appendChild(card);

    // Force reflow so the slide-in transition actually runs.
    requestAnimationFrame(() => {
      card.classList.add("azkarfx-visible");
    });

    card.querySelector(".azkarfx-close").addEventListener("click", () => {
      dismissCard(card);
    });

    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(() => dismissCard(card), 9000);

    return card;
  }

  function dismissCard(card) {
    if (!card || !card.parentNode) return;
    card.classList.remove("azkarfx-visible");
    card.classList.add("azkarfx-hiding");
    setTimeout(() => card.remove(), 400);
  }

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg && msg.type === "azkar-show" && msg.azkar) {
      buildCard(msg.azkar);
      sendResponse({ ok: true });
    }
  });
})();
