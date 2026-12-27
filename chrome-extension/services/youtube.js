import { to } from '../utils/async.js';

function getText(value) {
    if (!value) return '';
    if (value.simpleText) return value.simpleText;
    if (value.runs) return value.runs.map((run) => run.text || '').join('');
    return '';
}

function findVideos(data, videos = [], maxResults = 5) {
    if (videos.length >= maxResults || !data || typeof data !== 'object') {
        return videos;
    }

    if (Array.isArray(data)) {
        for (const item of data) {
            findVideos(item, videos, maxResults);
            if (videos.length >= maxResults) break;
        }
        return videos;
    }

    if (data.videoRenderer) {
        const video = data.videoRenderer;
        const thumbnails = video.thumbnail?.thumbnails || [];

        videos.push({
            id: video.videoId,
            title: getText(video.title),
            thumbnail:
                thumbnails.at(-1)?.url ||
                `https://ytimg.com{video.videoId}/mqdefault.jpg`,
            duration: getText(video.lengthText),
            views: getText(video.viewCountText),
            channel: getText(video.ownerText),
            published: getText(video.publishedTimeText),
            url: `https://youtube.com{video.videoId}`
        });

        if (videos.length >= maxResults) return videos;
    }

    for (const value of Object.values(data)) {
        findVideos(value, videos, maxResults);
        if (videos.length >= maxResults) break;
    }

    return videos;
}

/**
 * Searches YouTube directly via fetch and returns a [error, videos] tuple.
 * @param {string} query
 * @param {number} [maxResults=10]
 * @returns {Promise<[string | null, Array | null]>}
 */
export async function searchVideos(query, maxResults = 10) {
    const url = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(query);
    const [fetchErr, response] = await to(fetch(url));

    if (fetchErr) {
        return [fetchErr.message || 'Unable to search YouTube', null];
    }

    if (!response.ok) {
        return [`YouTube HTTP ${response.status}`, null];
    }

    const [jsonError, html] = await to(response.text());
    if (jsonError) {
        return [jsonError.message || 'Failed to read YouTube response', null];
    }

    const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
    if (!match) {
        return ['Could not parse YouTube search results', null];
    }

    try {
        const data = JSON.parse(match[1]);
        return [null, findVideos(data, [], maxResults)];
    } catch {
        return ['Invalid YouTube data format', null];
    }
}


export async function searchSuggestions(query, maxResults = 10) {
    if (!query?.trim()) return [null, []];
    const params = new URLSearchParams({
        ds: "yt",
        hl: "en",
        gl: "us",
        client: "youtube",
        gs_ri: "youtube",
        q: query.trim(),
        cp: query.trim().length
    });

    const url = `https://www.youtube.com/complete/search?${params}`;

    const [fetchError, response] = await to(fetch(url));

    if (fetchError) {
        return [fetchError.message || "Unable to search YouTube", null];
    }

    if (!response.ok) {
        return [`YouTube HTTP ${response.status}`, null];
    }
    // 1. Read as text instead of .json()
    const [textError, text] = await to(response.text());

    if (textError) {
        return [textError.message || "Failed to read YouTube response", null];
    }

    try {
        // 2. Extract the JSON array inside window.google.ac.h(...)
        const startIndex = text.indexOf('[');
        const endIndex = text.lastIndexOf(']');
        
        if (startIndex === -1 || endIndex === -1) {
            return ["Invalid YouTube JSONP format", null];
        }

        const jsonString = text.slice(startIndex, endIndex + 1);
        const data = JSON.parse(jsonString);
        const suggestions = data[1] ?? [];

        return [
            null,
            suggestions
                .slice(0, maxResults)
                .map(item => item[0])
        ];
    } catch {
        return ["Invalid YouTube data format", null];
    }
}


export const loadVideo = () => {};

export const playVideo = () => {};

export const pauseVideo = () => {};

export const adjustVolume = () => {};

export const fullscreenVideo = () => {};
