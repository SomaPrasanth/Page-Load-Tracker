# ⏱️ Page Load Tracker

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Browser](https://img.shields.io/badge/browser-Chrome%20|%20Edge%20|%20Brave-orange.svg)

A lightweight, highly efficient browser extension for Chromium-based browsers. This extension automatically calculates the exact time it takes for a webpage to fully load and detects how you navigated to the site (e.g., typing the URL directly vs. clicking a search engine link).

## ✨ Features

* **Precise Load Time:** Uses the modern browser `Performance` API to calculate exact load times down to the millisecond, displayed in seconds.
* **Navigation Detection:** Intelligently checks `document.referrer` to tell you if you clicked a link from another site or entered the URL directly.
* **Non-Intrusive UI:** Displays a clean, floating popup in the bottom right corner of your screen.
* **Auto-Dismiss:** The popup automatically disappears after 6 seconds so it doesn't clutter your browsing experience.

## 📂 Project Structure

\`\`\`text
PageLoadTracker/
├── manifest.json   # Extension configuration and permissions
├── content.js      # Core logic for performance tracking and UI injection
├── style.css       # Styling rules for the popup
└── README.md       # Project documentation
\`\`\`

## 🚀 How to Install (Developer Mode)

Since this extension is not published on the Chrome Web Store, you will need to load it directly into your browser using Developer Mode.

1. **Clone or Download** this repository to your local machine.
   \`\`\`bash
   git clone https://github.com/yourusername/PageLoadTracker.git
   \`\`\`
2. Open your Chromium-based browser (Chrome, Edge, Brave, etc.).
3. Navigate to the extensions page:
   * **Chrome:** Type `chrome://extensions/` in the URL bar.
   * **Edge:** Type `edge://extensions/` in the URL bar.
   * **Brave:** Type `brave://extensions/` in the URL bar.
4. Toggle **Developer mode** ON (usually located in the top right corner).
5. Click the **Load unpacked** button (usually in the top left).
6. Select the `PageLoadTracker` folder.
7. The extension is now installed and active!

## 💻 Usage

1. **Direct Entry Test:** Open a new tab and type a URL directly (e.g., `wikipedia.org`). Wait for the page to load, and look at the bottom right corner. The popup will state "Direct URL Entry (or Bookmark)".
2. **Referrer Test:** Go to a search engine like Google, search for a topic, and click a link. The popup will dynamically display "Clicked link from: www.google.com".

## 🛠️ Technical Details

* **Manifest V3:** Built using the latest, most secure extension architecture required by Google.
* **Content Script:** Injects a script into every webpage (`<all_urls>`) that waits for the `window.load` event.
* **Performance API:** Retrieves the `navigation` entry type to calculate `loadEventEnd`, ensuring high accuracy without slowing down the browser thread.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](https://github.com/yourusername/PageLoadTracker/issues) if you want to contribute.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.