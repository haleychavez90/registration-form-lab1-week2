console.log ("Hello, world!");
// HTML Selector
const main = document.getElementById("main-form");
const outputDiv = document.getElementById("output");

mainForm.addEventListener("submit", formHandler(event));

// Create form handler function
function formHandler(event) {
    event.preventDefault();
    console.log(event);
}

// Variables of inputs
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");

console.log('First Name: ${firstNameInput.value}');
console.log('Last Name: ${lastNameInput.value}');

// Output to the DOM
outputDiv.innerHTML = `<p>First Name:</p>` $(firstNameInput.value);
outputDiv.innerHTML += `<p>Last Name:</p>` $(lastNameInput.value);
<div>
  <h2>First Name: ${firstNameInput.value}</h2>
  <h2>Last Name: ${lastNameInput.value}</h2>
</div>

outputDiv.style.display = "block";

// Clear the form
firstNameInput.value = "";
lastNameInput.value = "";