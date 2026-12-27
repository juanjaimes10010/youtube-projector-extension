import { playVideo } from "../services/window.js";
import {  togglePlay, toggleRepeat, toggleShuffle } from "../state/playlists.js"


const onShuffle = () => {

    document.querySelector('#shuffle').addEventListener('click', (e) => {
        let shuffleBtn = e.currentTarget;

        toggleShuffle()

        shuffleBtn.classList.toggle('active-bg')
    })

}    


const onPlay = () => {

    document.querySelector('#play').addEventListener('click', async (e) => {
        let playBtn = e.currentTarget;

        togglePlay()

        playBtn.classList.toggle('active-bg')

        await playVideo()

    })

}



const onRepeat = () => {
    document.querySelector('#repeat').addEventListener('click', (e) => {
        let repeateBtn = e.currentTarget;

        toggleRepeat()

        repeateBtn.classList.toggle('active-bg')

    })
}

export const onActions = () => {
    onPlay()
    onShuffle()
    onRepeat()
}