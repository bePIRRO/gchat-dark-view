# 🌙 Google Chat Dark Mode Toggle

A lightweight, privacy-focused Chrome Extension built with Manifest V3 that brings a comfortable dark theme to Google Chat.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Manifest](https://img.shields.io/badge/manifest-V3-orange.svg)

## 🚀 Overview

Google Chat is great, but its default "light mode" can be straining during late-night coding sessions or long work hours. This extension provides a simple toggle to invert the interface into a sleek dark mode while preserving the original colors of images, emojis, and videos.

## ✨ Features

- **Persistent Preference:** Uses `chrome.storage` to remember your dark mode setting even after refreshing the page or restarting your browser.
- **Context-Aware:** Only activates on `chat.google.com` to stay lightweight and secure.
- **Smart Filtering:** Inverts the UI while re-inverting media elements so images and profile pictures don't look like "negatives."
- **Manifest V3:** Built using the latest Chrome Extension standards for better security and performance.

## 🛠️ Installation (Development Mode)

Since this project is hosted here on GitHub, you can install it manually for testing:

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/gchat-dark-mode.git](https://github.com/YOUR_USERNAME/gchat-dark-mode.git)
   ```
