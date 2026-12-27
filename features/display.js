import { openWindow } from "../services/window.js";
import { DISPLAYS, DISPLAY, setDisplay, refreshDisplay } from "../state/display.js";
import { setTab, setWindow, WINDOW } from "../state/window.js";


// render
export const renderDisplays = () => {
    const displayList = document.querySelector('#displayPopover ul')

    DISPLAYS.forEach( (display, i) => {
        displayList.innerHTML += `
            <li><button 
              type="button"
              data-display-index='${i}'
              popovertarget="displayPopover" 
              popovertargetaction="hide"
            >${display.name}</button></li>
        `;
    })
}

export const display = () => {
    renderDisplays()
}


// event listeners
export const onSelectDisplay = () => {
    const displayList = document.querySelector('#displayPopover ul')

    displayList.addEventListener('click', async (e) => {

        const button = e.target.closest('[data-display-index]');

        if(!button) return;

        const index = button.getAttribute('data-display-index');

        if (!displayList.contains(button)) return;

        setDisplay(DISPLAYS[index])
        
        const [error, window] = await openWindow(DISPLAY)
        
        setWindow(window)

        setTab(WINDOW.tabs[0])

        console.log(error ? error : window)

    })
}

export const onRefreshDisplay = () => {
    

}


