//throttling is a technique used to limit the rate at which a function can fire. It ensures that a function is only executed at most once every specified time interval. This is particularly useful for events that can occur frequently, such as window resizing, scrolling, or keypresses.
//Example of throttling a function that logs the window width when the window is resized:
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function (...args) {
        const context = this;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        }
        else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function () {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}