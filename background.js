chrome.action.onClicked.addListener(async (tab) => {
  // Ensure we only run this on Google Chat/Mail URLs
  if (
    tab.url.includes("chat.google.com") ||
    tab.url.includes("mail.google.com")
  ) {
    // Retrieve the current status
    const result = await chrome.storage.local.get("isDark")
    // If undefined, default to false. Toggle it.
    const newStatus = !result.isDark

    // Save the new status
    await chrome.storage.local.set({ isDark: newStatus })

    if (newStatus) {
      // Turn Dark Mode ON
      chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["./style.css"],
      })
    } else {
      // Turn Dark Mode OFF
      chrome.scripting.removeCSS({
        target: { tabId: tab.id },
        files: ["./style.css"],
      })
    }
  }
})

// Automatically apply Dark Mode if it was enabled previously
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (
    changeInfo.status === "complete" &&
    (tab.url.includes("chat.google.com") || tab.url.includes("mail.google.com"))
  ) {
    const result = await chrome.storage.local.get("isDark")
    if (result.isDark) {
      chrome.scripting.insertCSS({
        target: { tabId: tabId },
        files: ["./style.css"],
      })
    }
  }
})
