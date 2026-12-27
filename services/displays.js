import { to } from "../utils/async.js";

export const getDisplaysFromChrome = async () => {
    const [error, displays]= await to(chrome.system.display.getInfo())
    if(error) return ['failed to get displays', null]
    return [null, displays || []];
s};

export const onChromeDisplayChange = (callback) => {

    chrome.system.display.onDisplayChanged.addListener(callback)
}
