//debouncing is a technique used to limit the rate at which a function can fire. It ensures that a function is only executed after a certain amount of time has passed since it was last invoked. This is particularly useful for events that can occur frequently, such as window resizing, scrolling, or keypresses.

//Example of debouncing a function that logs the window width when the window is resized:
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}
function logWindowWidth() {
    console.log(`Window width: ${window.innerWidth}`);
}
const debouncedLogWindowWidth = debounce(logWindowWidth, 500);
window.addEventListener('resize', debouncedLogWindowWidth);
/*
Output: 
When the window is resized, the `logWindowWidth` function will only be called after 500 milliseconds have passed since the last resize event. If the user continues to resize the window within that 500 milliseconds, the timer will reset, and the function will only execute once the user has stopped resizing for at least 500 milliseconds. This prevents excessive calls to `logWindowWidth` and improves performance.
*/
