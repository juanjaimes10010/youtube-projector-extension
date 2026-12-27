import { updateWindowUrl } from '../services/window.js';

// global vairable setup
export let WINDOW = null
export let TAB = null


// functions
export const setWindow = (window) => WINDOW = window
export const setTab = (tab) => TAB = tab


export const updateWindowURL = async (url) => {
    if(!WINDOW) return console.log('failed to change window')
    
    await updateWindowUrl(url)
}
