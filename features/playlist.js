import { savePlaylistsToChrome } from "../services/storage.js"
import { PLAYLIST, PLAYLISTS, setPlaylist, setVideo, TEMP, setTemp, VIDEO, addPlaylist } from "../state/playlists.js"
import { updateWindowURL } from "../state/window.js"


export const renderPlaylistOptions = () => {
    const playlistList = document.querySelector('#playlistPopover ul')

    playlistList.innerHTML = ''
    PLAYLISTS.forEach((playlist, i) => {
        playlistList.innerHTML += `
            <li>
                <button 
                  type="button" 
                  data-playlist-action="select"
                  data-playlist-index="${i}"
                  popovertarget="playlistPopover" 
                  popovertargetaction="hide"
                >${playlist.name}</button>
                <button
                    type="button" 
                    data-playlist-action="delete"
                    data-playlist-index="${i}"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="rgb(255, 255, 255)" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>                
                </button>
            </li>
        `
    })
}

export const renderNewPlaylist = (playlist) => {
    const playlistList = document.querySelector('#playlistPopover ul')

    playlistList.innerHTML += `
        <li>
            <button 
                type="button" 
                data-playlist-action="select"
                data-playlist-index="${PLAYLISTS.length - 1}"
                popovertarget="playlistPopover" 
                popovertargetaction="hide"
            >${playlist.name}</button>
            <button
                type="button" 
                data-playlist-action="delete"
                data-playlist-index="${PLAYLISTS.length - 1}"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="rgb(255, 255, 255)" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>                
            </button>
        </li>
    `
}

export const renderPlaylist = () => {
    const playlistName = document.querySelector('#playlistName')
    const playlist = document.querySelector('#playlist')


    if(!VIDEO) playlistName.innerHTML = 'Welcome to Youtube Projector'
    if(VIDEO && PLAYLIST.videos.length > 0 && TEMP) playlistName.innerHTML = 'Playlist will not save'
    if(!VIDEO) playlist.innerHTML = `
        <button popoverTarget="searchPopover" popoverAction="show">Add Video</button>
    `
    if(!VIDEO && TEMP) playlist.innerHTML += `
        <button popoverTarget="playlistPopover" popoverAction="show">Add Playlist</button> 
    `

    if(PLAYLIST && !TEMP) playlistName.innerHTML = `Playlist - ${PLAYLIST.name}`
    if(PLAYLIST && PLAYLIST.videos.length === 0 && !TEMP) playlist.innerHTML = `
        <button popoverTarget="searchPopover" popoverAction="show">Add Video</button>
    `
    if(PLAYLIST && PLAYLIST.videos.length > 0) playlist.innerHTML = PLAYLIST.videos.map((video, i) => {
        return `
            <li class="video">
                <button class="video__content" draggable="true" data-video='${JSON.stringify(video).replaceAll(`'`, `"`)}'>
                    <div class="video__image">
                        <img src="${video.thumbnail}"/>
                    </div>
                    <div class="video__title">
                        <h3>${video.title}</h3>
                        <p>${video.channel}</p>
                    </div>
                </button>
                <button type="button" class="video__remove" data-video-index=${i}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="rgb(255, 255, 255)" d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>                        
                </button>
            </li>
        `
    }).join('')
} 

export const renderNewVideo = (video) => {
    const playlist = document.querySelector('#currentPlaylist')

    playlist.innerHTML += `
        <li class="video">
            <button class="video__content" draggable="true" data-video='${JSON.stringify(video).replaceAll(`'`, `"`)}'>
                <div class="video__image">
                    <img src="${video.thumbnail}"/>
                </div>
                <div class="video__title">
                    <h3>${video.title}</h3>
                    <p>${video.channel}</p>
                </div>
            </button>
            <button type="button" class="video__remove" data-video-index=${PLAYLIST.videos.length - 1}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="rgb(255, 255, 255)" d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>                        
            </button>
        </li>
    `
}




export const viewPlaylist = () => {
    renderPlaylistOptions()
    renderPlaylist()
}


// event listeners

export const onAddPlaylist = () => {
    const playlistForm = document.querySelector('#playlistPopover form')
    const playlistInput = document.querySelector('#playlistPopover input')

    playlistForm.addEventListener('submit', async e => {
        e.preventDefault()

        if(!playlistInput.value) return;

        const playlist = {
            name: playlistInput.value,
            videos: []
        }
        
        addPlaylist(playlist)

        renderNewPlaylist(playlist)
        
        playlistInput.value = ''

        const [error, success] = await savePlaylistsToChrome(PLAYLISTS)

        console.log(error ? error : success)
    })
}

export const onSelectPlaylist = () => {

    const playlistList = document.querySelector('#playlistPopover ul')


    playlistList.addEventListener('click', (e) => {
        const button = e.target.closest('[data-playlist-index]');
        
        if(!button) return;

        const index = button.getAttribute('data-playlist-index');

        if(button.getAttribute('data-playlist-action') != "select") return;

        if(!playlistList.contains(button)) return;

        setPlaylist(PLAYLISTS[index])
        
        setTemp(false)

        if(PLAYLIST.videos.length > 0) setVideo(PLAYLIST.videos[0])

        renderPlaylist()
    })
}

export const onDeletePlaylist = () => {

    const playlistList = document.querySelector('#playlistPopover ul')


    playlistList.addEventListener('click', async (e) => {
        const button = e.target.closest('[data-playlist-index]');

        if(!button) return;

        const index = button.getAttribute('data-playlist-index');

        if(button.getAttribute('data-playlist-action') !== "delete") return;

        if(!playlistList.contains(button)) return;

        if(PLAYLISTS[index] === PLAYLIST) {
            setVideo(null)
            setPlaylist({ name: 'temp', videos: [] })
            setTemp(true)
            renderPlaylist()
        }

        PLAYLISTS.splice(index, 1)

        renderPlaylistOptions()

        const [error, success] = await savePlaylistsToChrome(PLAYLISTS)

        console.log(error ? error : success)        

    })
}


export const onSelectVideo = () => {
    const videoList = document.querySelector('main ol')

    videoList.addEventListener('click', async (e) => {

        const button = e.target.closest('button.video__content')

        if(!button) return;
        
        if(!videoList.contains(button)) return;
        
        const index = button.getAttribute('data-video-index')

        setVideo(PLAYLIST[index])
        
        videoList.querySelectorAll('.video__content').forEach( v => {
            v.classList.remove('active-bg')
        })

        button.classList.add('active-bg');

        const video = JSON.parse(button.getAttribute('data-video'))

        await updateWindowURL(`https://youtube.com/watch?v=${video.id}`)
    })
}

export const onDeleteVideo = () => {
    const videoList = document.querySelector('main ol')

    videoList.addEventListener('click', async (e) => {
        const button = e.target.closest('button.video__remove')
        
        if(!button) return;
        
        if(!videoList.contains(button)) return;
        
        const index = button.getAttribute('data-video-index')

        if((VIDEO === PLAYLIST.videos[index]) && PLAYLIST.videos.length === 1) setVideo(null)
        
        PLAYLIST.videos.splice(index, 1)

        if(PLAYLIST.videos.length > 0) setVideo(PLAYLIST.videos[0])
            
        else setVideo(null)

        renderPlaylist()

        const [error, success] = await savePlaylistsToChrome(PLAYLISTS)

        console.log(error ? error : success)           

    })

}

export const onPlaylist = () => {
    onAddPlaylist()
    onSelectPlaylist()
    onDeletePlaylist()
    onSelectVideo()
    onDeleteVideo()
}