//promises 
// A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

// Example of a promise
let myPromise = new Promise((resolve, reject) => {
    let success = true;
    if(success){
        resolve("Promise resolved successfully!");
    } else {
        reject("Promise rejected.");
    }   
});

myPromise.then((message) => {
    console.log(message); // Output: Promise resolved successfully!
}).catch((error) => {
    console.log(error);
});
// Example of a promise with setTimeout
let delayedPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("This promise is resolved after 2 seconds!");
    }, 2000);
});
delayedPromise.then((message) => {
    console.log(message); // Output: This promise is resolved after 2 seconds!
}).catch((error) => {
    console.log(error);
});
// Example of a promise with fetch API
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        console.log(data); // Output: { userId: 1, id: 1, title: "...", body: "..." }
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });


