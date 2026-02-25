//Async/Await is a syntactic sugar over 
// promises that makes asynchronous code look more like synchronous code.
/*
1)Async-Await is a special syntax used to work with promises.
2)Async Function always returns a Promise.
*/
// Example of async/await
async function fetchData() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        let data = await response.json();
        console.log(data); // Output: { userId: 1, id: 1, title: "...", body: "..." }
    } catch (error) {
        console.error('Error fetching data:', error);
    }       
}
fetchData();
// Example of async/await with setTimeout
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function delayedMessage() {
    console.log("Message will be displayed after 2 seconds...");
    await delay(2000);
    console.log("This message is displayed after 2 seconds!");
}
delayedMessage();

