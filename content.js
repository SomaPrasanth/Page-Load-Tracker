window.addEventListener('load', () => {
    // A slight delay ensures the browser has finalized all performance metrics
    setTimeout(() => {
        // 1. Get the navigation performance data
        const navEntry = performance.getEntriesByType('navigation')[0];
        if (!navEntry) return;

        // Calculate load time in milliseconds, then convert to seconds
        const loadTimeMs = Math.round(navEntry.loadEventEnd);
        const loadTimeSec = (loadTimeMs / 1000).toFixed(2);

        // 2. Determine how the user entered the site
        let entryMethod = "Direct URL Entry (or Bookmark)";
        if (document.referrer) {
            try {
                const referrerURL = new URL(document.referrer);
                entryMethod = `Clicked link from: ${referrerURL.hostname}`;
            } catch (e) {
                entryMethod = "Clicked link from another page";
            }
        }

        // 3. Display the popup
        showPopup(loadTimeSec, entryMethod);
    }, 0);
});

function showPopup(time, method) {
    // Create the popup container
    const popup = document.createElement('div');
    popup.id = 'load-time-extension-popup';
    
    popup.innerHTML = `
        <div class="load-time-header">Page Load Stats</div>
        <div class="load-time-content">
            <p>⏱️ <strong>Load Time:</strong> ${time} seconds</p>
        </div>
        <button id="load-time-close">Close</button>
    `;

    document.body.appendChild(popup);

    // Add click event to close button
    document.getElementById('load-time-close').addEventListener('click', () => {
        popup.remove();
    });

    // Automatically remove the popup after 6 seconds so it doesn't get annoying
    setTimeout(() => {
        if (document.body.contains(popup)) {
            popup.remove();
        }
    }, 6000);
}