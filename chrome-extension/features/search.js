import { searchSuggestions, searchVideos } from '../services/youtube.js'
import { addVideo, VIDEO } from '../state/playlists.js'
import { formatViewCount } from '../utils/format.js'
import { renderNewVideo, renderPlaylist } from './playlist.js'

// globals
let VIDEOS = null
let CACHE = {}
let INPUT = ''
let SUGGESTIONS = []


// render & clear
const clearSuggestions = () => {
    const suggestionList = document.querySelector('#searchPopover > .popover__body > search > ul')
    suggestionList.innerHTML = ''
}

const renderSuggestions = () => {
    const suggestionList = document.querySelector('#searchPopover > .popover__body > search > ul')

    if(CACHE[INPUT]) {

        suggestionList.innerHTML = ''
        CACHE[INPUT].forEach( suggestion => {
            suggestionList.innerHTML += `
                <li><button type="button">${suggestion}</button></li>
            `
        })
    }  else {

        suggestionList.innerHTML = ''
        SUGGESTIONS.forEach( suggestion => {
            suggestionList.innerHTML += `
                <li><button type="button">${suggestion}</button></li>
            `
        })
    }

}

const renderVideos = () => {
    const videoList = document.querySelector('#searchPopover > .popover__body > ul')
    
    if(!VIDEOS) return;

    videoList.innerHTML = ''
    VIDEOS.forEach( video => {
        videoList.innerHTML += `
            <li>
                <button 
                    type="button"
                    data-video='${encodeURIComponent(JSON.stringify(video))}'
                    popovertarget="searchPopover"
                    popovertargetaction="hide"
                >
                    <div>
                        <img src="${video.thumbnail}"/>
                        <span>${formatViewCount(video.views)}</span>
                    </div>
                    <div>
                        <h2>${video.title}</h2>
                        <p>${video.channel}</p>
                    </div>
                </button>
            </li>
        `
    })
}

const renderInput = () => {
    const input = document.querySelector('#searchPopover input')
    input.value = INPUT
}


// event listeners
const onInput = () => {

    const input = document.querySelector('#searchPopover input')
    const search = document.querySelector('#searchPopover search')

    input.addEventListener('input', async e => {
        const value = e.currentTarget.value;

        if(!value){ 
            renderSuggestions()
            return;
        }

        INPUT = value

        if(CACHE[INPUT]) {
            renderSuggestions()
            return;
        }


        const [error, result] = await searchSuggestions(INPUT)

        if(error) console.log('failed to get suggestions')
        else if(result) {
            SUGGESTIONS = CACHE[INPUT] = result;
            renderSuggestions()
        }

    })

    search.addEventListener('focusout', (e) => {
        // e.preventDefault()
        // clearSuggestions()
    })

    input.addEventListener('focus', (e) => {
        renderSuggestions()
    })
}



const onSelectSuggestion = () => {
    const suggestionList = document.querySelector('#searchPopover > .popover__body > search > ul')

    suggestionList.addEventListener('click', e => {
        const button = e.target.closest('button')
        if(!button || !suggestionList.contains(button)) return
        
        const query = button.textContent

        INPUT = query

        renderInput()

        clearSuggestions()

        document.querySelector('#searchPopover').requestSubmit()
    })

}

const onSearchVideo = () => {
    const form = document.querySelector('#searchPopover')
    const input = document.querySelector('#searchPopover input')


    form.addEventListener('submit', async e => {
        e.preventDefault()
        const query = input.value;

        if(!query) return;

        const [error, result] = await searchVideos(query)

        if(error) return;
        
        VIDEOS = result
        
        renderVideos()
    })
}

const onSelectVideo = () => {
    const videoList = document.querySelector('#searchPopover > .popover__body > ul')

    videoList.addEventListener('click', async e => {
        const button = e.target.closest('button')
        if(!button || !videoList.contains(button)) return
        
        const video = JSON.parse(decodeURIComponent(button.getAttribute('data-video')))

        console.log('raw json', video)

        await addVideo(video)
        console.log(video)
        if(!VIDEO) renderNewVideo(video)
        else renderPlaylist()
        
    })
}

export const onSearch = () => {
    onInput()
    onSelectSuggestion()
    onSearchVideo()
    onSelectVideo()
}



