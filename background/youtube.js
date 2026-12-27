
function getText(value) {
  if (!value) return "";

  if (value.simpleText) {
    return value.simpleText;
  }

  if (value.runs) {
    return value.runs
      .map(run => run.text || "")
      .join("");
  }

  return "";
}

function findVideos(data, videos = []) {
  if (!data || typeof data !== "object") {
    return videos;
  }

  if (Array.isArray(data)) {
    for (const item of data) {
      findVideos(item, videos);
    }

    return videos;
  }

  if (data.videoRenderer) {
    const video = data.videoRenderer;

    const thumbnails =
      video.thumbnail?.thumbnails || [];

    videos.push({
      id: video.videoId,

      title: getText(video.title),

      thumbnail:
        thumbnails.at(-1)?.url ||
        `https://i.ytimg.com/vi/${video.videoId}/mqdefault.jpg`,

      duration: getText(video.lengthText),

      views: getText(video.viewCountText),

      channel: getText(video.ownerText),

      published: getText(video.publishedTimeText),

      url:
        `https://www.youtube.com/watch?v=${video.videoId}`
    });
  }

  for (const value of Object.values(data)) {
    findVideos(value, videos);
  }

  return videos;
}

async function searchYouTube(query) {
  const url =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(query);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`YouTube HTTP ${response.status}`);
  }

  const html = await response.text();

  const match = html.match(
    /var ytInitialData = (\{.*?\});<\/script>/s
  );

  if (!match) {
    throw new Error("Could not find ytInitialData");
  }

  const data = JSON.parse(match[1]);

  return findVideos(data);
}

chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {

    if (message.action === "SEARCH_YOUTUBE") {
      searchYouTube(message.query)
        .then(videos => {
          sendResponse({
            success: true,
            videos: videos.slice(0, 5)
          });
        })
        .catch(error => {
          sendResponse({
            success: false,
            error: error.message
          });
        });

      return true;
    }
  }
);
