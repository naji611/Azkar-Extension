importScripts("azkar-data.js");

const ALARM_NAME = "azkar-reminder-tick";
const DEFAULT_INTERVAL_MIN = 60;

function getActiveAzkarList(callback) {
  chrome.storage.sync.get(["customAzkarList"], (stored) => {
    const list = stored.customAzkarList;
    if (Array.isArray(list) && list.length > 0) callback(list);
    else callback(DEFAULT_AZKAR_LIST);
  });
}

function getRandomAzkar(list) {
  const i = Math.floor(Math.random() * list.length);
  return list[i];
}

function showNotification(azkar) {
  chrome.notifications.create(
    `azkar-${Date.now()}`,
    {
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: azkar.arabic,
      message: `${azkar.translit} — ${azkar.meaning}`,
      priority: 1
    }
  );
}

function showInPageOverlay(azkar) {
  chrome.tabs.query({ active: true, lastFocusedWindow: true }, (tabs) => {
    const tab = tabs && tabs[0];
    if (!tab || !tab.id) {
      // No usable active tab (e.g. only a chrome:// page is open) — fall back.
      showNotification(azkar);
      return;
    }
    chrome.tabs.sendMessage(tab.id, { type: "azkar-show", azkar }, () => {
      // If the content script isn't present on this page (chrome:// pages,
      // web store, etc.), sendMessage errors — fall back to a notification.
      if (chrome.runtime.lastError) {
        showNotification(azkar);
      }
    });
  });
}

function triggerReminder() {
  chrome.storage.sync.get(["enabled", "popupStyle"], (stored) => {
    const enabled = stored.enabled !== undefined ? stored.enabled : true;
    if (!enabled) return;

    const style = stored.popupStyle || "custom";

    getActiveAzkarList((list) => {
      const azkar = getRandomAzkar(list);
      if (style === "native") {
        showNotification(azkar);
      } else {
        showInPageOverlay(azkar);
      }
    });
  });
}

function scheduleAlarm(intervalMinutes) {
  chrome.alarms.clear(ALARM_NAME, () => {
    chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: intervalMinutes,
      periodInMinutes: intervalMinutes
    });
  });
}

// Initialize on install/startup: read stored settings, default them if missing.
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(["intervalMinutes", "enabled", "popupStyle"], (stored) => {
    const interval = stored.intervalMinutes || DEFAULT_INTERVAL_MIN;
    const enabled = stored.enabled !== undefined ? stored.enabled : true;
    const popupStyle = stored.popupStyle || "custom";
    chrome.storage.sync.set({ intervalMinutes: interval, enabled, popupStyle });
    if (enabled) scheduleAlarm(interval);
  });
});

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.sync.get(["intervalMinutes", "enabled"], (stored) => {
    const interval = stored.intervalMinutes || DEFAULT_INTERVAL_MIN;
    const enabled = stored.enabled !== undefined ? stored.enabled : true;
    if (enabled) scheduleAlarm(interval);
  });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) triggerReminder();
});

// React to settings changes from the popup.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;

  if (changes.enabled) {
    if (changes.enabled.newValue) {
      chrome.storage.sync.get(["intervalMinutes"], (stored) => {
        scheduleAlarm(stored.intervalMinutes || DEFAULT_INTERVAL_MIN);
      });
    } else {
      chrome.alarms.clear(ALARM_NAME);
    }
  }

  if (changes.intervalMinutes) {
    chrome.storage.sync.get(["enabled"], (stored) => {
      const enabled = stored.enabled !== undefined ? stored.enabled : true;
      if (enabled) scheduleAlarm(changes.intervalMinutes.newValue);
    });
  }
});

// Manual "show one now" trigger from the popup.
chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === "show-now") triggerReminder();
});
