import { getPlaylistsFromChrome, savePlaylistsToChrome } from '../services/storage.js'

// init
export const getPlaylists = async () => {
    const [playlistError, playlists] = await getPlaylistsFromChrome();
    if (playlists) return playlists;


    console.log('failed to get playlists from chrome storage')
    console.log(playlistError)
    return [];
}

export let PLAYLISTS = await getPlaylists()
export let PLAYLIST = { name: 'temp', videos: [] }
export let VIDEO = null 
export let PLAYED = []
export let ORDER = []
export let TEMP = true
export let PLAY = false
export let SHUFFLE = false
export let REPEAT = false
export let VOLUME = 0
export let TIME = 0

// set
export const setTemp = (temp) => TEMP = temp
export const setPlaylist = (playlist) => PLAYLIST = playlist

export const setVideo = (video) => VIDEO = video
export const setShuffle = (shuffle) => SHUFFLE = shuffle
export const setRepeat = (repeat) => REPEAT = repeat

export const setVolume = (volume) => VOLUME = volume
export const setTime = (time) => TIME = time

// toggle
export const togglePlay = (play) => PLAY = play
export const toggleShuffle = (shuffle) => SHUFFLE = shuffle
export const toggleRepeat = (repeat) => REPEAT = repeat


// add
export const addVideo = async (video) => {
    PLAYLIST.videos.push(video)

    if(!VIDEO) setVideo(video)

    const [error, success] = await savePlaylistsToChrome(PLAYLISTS)

    console.log(error ? error : success)
}

export const addPlaylist = async (playlist) => {
    PLAYLISTS.push(playlist)

    const [error, success] = await savePlaylistsToChrome(PLAYLISTS)

    console.log(error ? error : success)
}