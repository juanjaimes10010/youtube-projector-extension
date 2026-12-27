import { PLAY } from "../state/playlists.js";
import { TAB } from "../state/window.js";
import { to } from "../utils/async.js";

export const openWindow = async (display, url = 'pages/projector.html') => {
    const { left, top, width, height } = display.bounds;

    // 1. Create the window at the target display's coordinates
    const window = await chrome.windows.create({
      url,
      left,
      top,
      width,
      height,
      focused: false,
    });

    const [error, result] = await to(chrome.windows.update(window.id, { state: 'fullscreen' })); // or 'maximized'
    if(error) return['Failed to open projector window:', null];
    else if(result) return [null, window];
};

export const updateWindowUrl = async (url) => {
    if(!TAB) return;
    const [updateError, updatedTab] = await to(chrome.tabs.update(TAB.id, { url }));

    if (updateError) {
      return ['Failed to update window URL', null];
    }

    return [null, updatedTab];
};


export const startVideo = async () => {
  
}

export const pauseVideo = async () => {
  if (!TAB) return;

  await chrome.scripting.executeScript({
    target: { tabId: TAB.id },
    func: () => {
      const video = document.querySelector('video');
      if (video) video.pause();
    }
  });
}

export const playVideo = async () => {
  if (!TAB) return;

  await chrome.scripting.executeScript({
    target: { tabId: TAB.id },
    func: () => {
      const video = document.querySelector('video');
      if (video) video.paused ? video.play() : video.pause();
    }
  });
}

export const setVolumeVideo = async (tab, volume) => {
  if (!TAB) return;

  await chrome.scripting.executeScript({
    target: { tabId: TAB.id },
    func: () => {
      const video = document.querySelector('video');
      if (video) video.volume = volume;
    }
  });
}

export const setTimeVideo = async (tab, time) => {
  if (!TAB) return;

  await chrome.scripting.executeScript({
    target: { tabId: TAB.id },
    func: () => {
      const video = document.querySelector('video');
      if (video) video.currentTime = time;
    }
  });
}

// chrome get
export const getTimeVideo = async () => {
    if (!TAB) return;

    const result = await chrome.scripting.executeScript({
      target: { tabId: TAB.id },
      func: () => {
        const video = document.querySelector('video');
        if (video) return video.currentTime;
      }
    });

    if(!result) return ['failed to get video time from chrome', null]

    if(!result[0]) return ['failed to get video time from frame', null]

    if(!result[0].result) return ['failed to get video time from video', null]


    return [result[0].result, null] 
}

