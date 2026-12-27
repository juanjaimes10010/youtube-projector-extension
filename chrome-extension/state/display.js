import { getDisplaysFromChrome } from '../services/displays.js';
import { openWindow } from '../services/window.js';
// global vairable setup
export const getDisplays = async () => {
    const [displayError, displays] = await getDisplaysFromChrome()
    
    if(displays) return displays;
    
    console.log('failed to get displays from chrome api')
    console.log(displayError)
    return [];
    
}

export let DISPLAYS = await getDisplays() 
export let DISPLAY = null


export const setDisplays = (displays) => DISPLAYS = displays
export const setDisplay = (display) => DISPLAY = display

export const refreshDisplay = async () => setDisplays(await getDisplays())