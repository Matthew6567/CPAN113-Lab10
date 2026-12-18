// Select the HTML elements
const input = document.getElementById("itemInput");
const button = document.getElementById("addButton");
const list = document.getElementById("itemList");

// Run when the button is clicked
button.addEventListener("click", function() {

    // Get the text entered by the user
    const text = input.value.trim();

    // Prevent empty items from being added
    if (text === "") {
        return;
    }

    // Create a new list item
    const newItem = document.createElement("li");

    // Add the user's text to the list item
    newItem.textContent = text;

    // Change the color of the new item
    newItem.style.color = "blue";

    // Add the new item to the list
    list.appendChild(newItem);

    // Clear the input box
    input.value = "";
});