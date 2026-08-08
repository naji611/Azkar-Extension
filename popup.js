const enabledToggle = document.getElementById("enabledToggle");
const styleSelect = document.getElementById("styleSelect");
const intervalSelect = document.getElementById("intervalSelect");
const customIntervalInput = document.getElementById("customIntervalInput");
const showNowBtn = document.getElementById("showNowBtn");
const previewArabic = document.getElementById("previewArabic");
const previewMeaning = document.getElementById("previewMeaning");

const PRESET_MINUTES = ["5", "10", "15", "20", "30", "45", "60", "90", "120", "180", "240", "360"];

function currentAzkarList(callback) {
  chrome.storage.sync.get(["customAzkarList"], (stored) => {
    const list = stored.customAzkarList;
    if (Array.isArray(list) && list.length > 0) callback(list);
    else callback(DEFAULT_AZKAR_LIST);
  });
}

function renderRandomPreview() {
  currentAzkarList((list) => {
    const azkar = list[Math.floor(Math.random() * list.length)];
    previewArabic.textContent = azkar.arabic;
    previewMeaning.textContent = `${azkar.translit} — ${azkar.meaning}`;
  });
}

function applyIntervalToUI(minutes) {
  const str = String(minutes);
  if (PRESET_MINUTES.includes(str)) {
    intervalSelect.value = str;
    customIntervalInput.style.display = "none";
  } else {
    intervalSelect.value = "custom";
    customIntervalInput.style.display = "block";
    customIntervalInput.value = str;
  }
}

chrome.storage.sync.get(["enabled", "intervalMinutes", "popupStyle"], (stored) => {
  enabledToggle.checked = stored.enabled !== undefined ? stored.enabled : true;
  styleSelect.value = stored.popupStyle || "custom";
  applyIntervalToUI(stored.intervalMinutes || 60);
});

renderRandomPreview();

enabledToggle.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: enabledToggle.checked });
});

styleSelect.addEventListener("change", () => {
  chrome.storage.sync.set({ popupStyle: styleSelect.value });
});

intervalSelect.addEventListener("change", () => {
  if (intervalSelect.value === "custom") {
    customIntervalInput.style.display = "block";
    customIntervalInput.focus();
    return;
  }
  customIntervalInput.style.display = "none";
  chrome.storage.sync.set({ intervalMinutes: parseInt(intervalSelect.value, 10) });
});

customIntervalInput.addEventListener("change", () => {
  let val = parseInt(customIntervalInput.value, 10);
  if (!val || val < 1) val = 60;
  if (val > 1440) val = 1440;
  customIntervalInput.value = val;
  chrome.storage.sync.set({ intervalMinutes: val });
});

showNowBtn.addEventListener("click", () => {
  chrome.runtime.sendMessage({ type: "show-now" });
  renderRandomPreview();
});

document.getElementById("editListBtn").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
