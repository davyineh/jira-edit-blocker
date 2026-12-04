/* global chrome */
function updateBadge(enabled) {
  chrome.action.setBadgeText({ text: enabled ? '' : 'OFF' });
  chrome.action.setBadgeBackgroundColor({ color: '#de350b' });
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get({ enabled: true }, ({ enabled }) => updateBadge(enabled));
});
chrome.runtime.onStartup.addListener(() => {
  chrome.storage.sync.get({ enabled: true }, ({ enabled }) => updateBadge(enabled));
});
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) updateBadge(changes.enabled.newValue);
});
