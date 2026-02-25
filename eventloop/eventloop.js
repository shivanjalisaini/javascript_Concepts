//eventloop
console.log("Script start");

setTimeout(() => {
  console.log("Inside setTimeout");
}, 0);
Promise.resolve().then(() => {
  console.log("Inside Promise");
});

console.log("Script end");  
/*
Output:
Script
Script start
Script end
Inside Promise
Inside setTimeout
Explanation:
1. The script starts executing and logs "Script start".
2. The setTimeout callback is scheduled to run after 0 milliseconds, but it will be placed in the event queue and will only execute after the current call stack is empty.
3. The Promise is resolved immediately, and its .then() callback is also scheduled to run after the current call stack is empty, but it has a higher priority than setTimeout.
4. The script continues to execute and logs "Script end".
5. After the current call stack is empty, the Promise's .then() callback executes first, logging "Inside Promise".
6. Finally, the setTimeout callback executes, logging "Inside setTimeout".
This demonstrates how the JavaScript event loop handles asynchronous operations and the order of execution for different types of tasks.
*/




