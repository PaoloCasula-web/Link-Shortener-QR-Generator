// Store the last shortened link so popup can show it
let lastResult = null;

// Create context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "shortenAndQR",
    title: "Shorten & Generate QR",
    contexts: ["link"]
  });
});

// Listen for context menu click
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "shortenAndQR" && info.linkUrl) {
    try {
      const shortUrl = await shortenLink(info.linkUrl);
      const qrUrl = makeQR(shortUrl);
      lastResult = { original: info.linkUrl, short: shortUrl, qr: qrUrl };

      // Open popup automatically
      chrome.action.openPopup();
    } catch (err) {
      console.error("Error shortening link:", err);
    }
  }
});

// TinyURL shortening
async function shortenLink(longUrl) {
  const api = `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`;
  const res = await fetch(api);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}

// QR generator
function makeQR(url) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
}

// Provide data to popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === "GET_LAST") {
    sendResponse(lastResult);
  }
});
