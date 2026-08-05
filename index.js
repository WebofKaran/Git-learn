// Simple JavaScript Example

// Display a message in the browser console
console.log("Hello, World!");

// Store a name in a variable
let name = "Karan";

// Display a greeting
console.log("Welcome, " + name + "!");

// Function to add two numbers
function add(a, b) {
    return a + b;
}

// Call the function
let result = add(10, 20);
console.log("Sum:", result);

// Change the text of an HTML element (if it exists)
const heading = document.getElementById("heading");

if (heading) {
    heading.textContent = "JavaScript is Working!";
}
