const rowsContainer = document.getElementById("rows");
const addRowBtn = document.getElementById("addRowBtn");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const statusMsg = document.getElementById("statusMsg");

function createRow(azkar) {
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `
    <input type="text" class="arabic-input" placeholder="Arabic" value="${escapeHtml(azkar.arabic)}" />
    <input type="text" class="translit-input" placeholder="Transliteration" value="${escapeHtml(azkar.translit)}" />
    <input type="text" class="meaning-input" placeholder="Meaning" value="${escapeHtml(azkar.meaning)}" />
    <button class="delete-btn" title="Delete">&times;</button>
  `;
  row.querySelector(".delete-btn").addEventListener("click", () => row.remove());
  return row;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

function renderList(list) {
  rowsContainer.innerHTML = "";
  list.forEach((azkar) => rowsContainer.appendChild(createRow(azkar)));
}

function collectList() {
  const rows = rowsContainer.querySelectorAll(".row");
  const list = [];
  rows.forEach((row) => {
    const arabic = row.querySelector(".arabic-input").value.trim();
    const translit = row.querySelector(".translit-input").value.trim();
    const meaning = row.querySelector(".meaning-input").value.trim();
    if (arabic || translit || meaning) {
      list.push({ arabic, translit, meaning });
    }
  });
  return list;
}

function showStatus(text) {
  statusMsg.textContent = text;
  setTimeout(() => {
    if (statusMsg.textContent === text) statusMsg.textContent = "";
  }, 2500);
}

chrome.storage.sync.get(["customAzkarList"], (stored) => {
  const list = Array.isArray(stored.customAzkarList) && stored.customAzkarList.length > 0
    ? stored.customAzkarList
    : DEFAULT_AZKAR_LIST;
  renderList(list);
});

addRowBtn.addEventListener("click", () => {
  rowsContainer.appendChild(createRow({ arabic: "", translit: "", meaning: "" }));
});

saveBtn.addEventListener("click", () => {
  const list = collectList();
  if (list.length === 0) {
    showStatus("Add at least one azkar before saving.");
    return;
  }
  chrome.storage.sync.set({ customAzkarList: list }, () => {
    showStatus(`Saved ${list.length} azkar.`);
  });
});

resetBtn.addEventListener("click", () => {
  chrome.storage.sync.remove("customAzkarList", () => {
    renderList(DEFAULT_AZKAR_LIST);
    showStatus("Reset to the default list.");
  });
});
