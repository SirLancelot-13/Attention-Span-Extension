'use strict';

// Content script file will run in the context of web page.
// With content script you can manipulate the web pages using
// Document Object Model (DOM).
// You can also pass information to the parent extension.

// We execute this script by making an entry in manifest.json file
// under `content_scripts` property

// For more information on Content Scripts,
// See https://developer.chrome.com/extensions/content_scripts

let videoContainer = null;
let isVideoActive = false;
let originalBodyWidth = '';

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'TOGGLE_VIDEO') {
    if (isVideoActive) {
      // Remove video and restore split
      if (videoContainer) {
        videoContainer.remove();
        videoContainer = null;
      }
      document.body.style.width = originalBodyWidth;
      isVideoActive = false;
    } else {
      // Store original width, then set to 50%
      originalBodyWidth = document.body.style.width;
      document.body.style.width = '70vw';

      // Create fixed container for the right half of the screen
      videoContainer = document.createElement('div');
      videoContainer.style.position = 'fixed';
      videoContainer.style.right = '0';
      videoContainer.style.top = '0';
      videoContainer.style.width = '273px';
      videoContainer.style.height = 'min(650px,100vh)';
      videoContainer.style.zIndex = '2147483647'; // Max z-index to stay on top
      videoContainer.style.backgroundColor = 'black';

      // Create and configure video element
      const video = document.createElement('video');
      video.src = chrome.runtime.getURL('content_vid/Subway_surfers_1_hour_Gameplay_no_commentary_free_to_use_48KBPS.mp4');
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.style.width = '273px';
      video.style.height = '650px';
      video.style.objectFit = 'cover';

      videoContainer.appendChild(video);
      document.documentElement.appendChild(videoContainer);

      isVideoActive = true;
    }
    sendResponse({ success: true });
  }
  return true;
});
