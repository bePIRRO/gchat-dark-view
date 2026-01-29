let isDark = false

chrome.action.onClicked.addListener((tab) => {
  // Ensure we only run this on Google Chat URLs to avoid errors
  if (
    tab.url.includes("chat.google.com")
    // || tab.url.includes("mail.google.com")
  ) {
    if (!isDark) {
      // Turn Dark Mode ON
      chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["styles.css"],
      })
      isDark = true
    } else {
      // Turn Dark Mode OFF
      chrome.scripting.removeCSS({
        target: { tabId: tab.id },
        files: ["styles.css"],
      })
      isDark = false
    }
  }
})
