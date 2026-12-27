import { to } from '../utils/async.js'

export const savePlaylistsToChrome = async (playlists) => {
    const [error] = await to(chrome.storage.local.set({ karaoke: playlists }));
    return error ? [error, null] : [null, true];
};

export const getPlaylistsFromChrome = async () => {
    const [error, result] = await to(chrome.storage.local.get('karaoke'));
    if (error) return [error, null];
    return [null, result.karaoke || []];
};


// export const removePlaylistFromChrome = async (playlistName) => {
//     // 1. `current` is already the playlists array
//     const [getErr, current] = await getPlaylistsFromChrome();
//     if (getErr) return [getErr, null];

//     // 2. Filter out the deleted playlist
//     const updated = current.filter((p) => p.name !== playlistName);

//     // 3. Reuse savePlaylistsToChrome instead of raw chrome.storage + try/catch
//     const [saveErr] = await savePlaylistsToChrome(updated);
//     if (saveErr) return [saveErr, null];

//     return [null, updated];
// };
