import { onActions } from './features/actions.js';
import { display, onSelectDisplay } from './features/display.js';
import { onSearch } from './features/search.js';
import { onPlaylist, viewPlaylist } from './features/playlist.js';


const view = () => {
    viewPlaylist()
    display()
}

const listeners = () => {
    onSelectDisplay()
    onPlaylist()
    onSearch()
    onActions()
}


const init = () => {
    view()
    listeners()
}


init()