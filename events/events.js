//events

//1. click event
const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  alert("Clicked");
});

//2. mouseover event
btn.addEventListener("mouseover", () => {
  console.log("Mouse over the button");
});

//3. keydown event
document.addEventListener("keydown", (event) => {
  console.log(`Key pressed: ${event.key}`);
});

//4. form submit event
const form = document.getElementById("myForm"); 
form.addEventListener("submit", (event) => {
  event.preventDefault(); 
  console.log("Form submitted");
});

//5. window resize event
window.addEventListener("resize", () => {
  console.log("Window resized");
});

//6. scroll event
window.addEventListener("scroll", () => {
  console.log("Page scrolled");
});

//7. change event
const input = document.getElementById("myInput");
input.addEventListener("change", () => {
  console.log("Input value changed");
});

//8. load event
window.addEventListener("load", () => {
  console.log("Page loaded");
});

//9. focus event
input.addEventListener("focus", () => {
  console.log("Input focused");
});

//10. blur event
input.addEventListener("blur", () => {
  console.log("Input lost focus");
});


