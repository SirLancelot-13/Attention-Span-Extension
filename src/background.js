'use strict';

// With background scripts you can communicate with popup
// and contentScript files.
// For more information on background script,
// See https://developer.chrome.com/extensions/background_pages

chrome.action.onClicked.addListener((tab) => {
  if (tab.id) {
    chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_VIDEO' }, () => {
      if (chrome.runtime.lastError) {
        console.error('Could not send message, content script might not be injected:', chrome.runtime.lastError.message);

        // Dynamically inject the content script if it's not present
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['contentScript.js']
        }).then(() => {
          // Send the message again after successful injection
          chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_VIDEO' });
        }).catch((err) => {
          console.error('Failed to inject script: ', err);
        });
      }
    });
  }
});
