/* Script to validate the form in booking.html */

/* Get needed elements */
const form = document.getElementById("form");
const packages = document.getElementById("packages");
const name = document.getElementById("name");
const people = document.getElementById("people");
const errorBox = document.getElementById("errorBox");
const resetButton = document.getElementById("resetButton");

/* Check the form when user tries to submit it */
function validateForm(event) {
    errorBox.textContent = "";
    name.style.border = "";
    packages.style.border = "";
    people.style.border = "";
    errorBox.style.border = "";    
    // trim() removes spaces from start and end
    if (name.value.trim() === "") {
        errorBox.textContent += "\nNo name entered!";
        event.preventDefault();
        name.style.border = "2px red solid";            
    }
    if (packages.value.trim() === "") {
        errorBox.textContent += "\nNo package selected!";
        event.preventDefault();
        packages.style.border = "2px red solid";            
    }
    if (people.value < 1 || people.value > 8 || people.value % 1 !== 0) {
        errorBox.textContent += "\nEnter between 1 and 8 people!";
        event.preventDefault();
        people.style.border = "2px red solid";            
    }
    if (packages.value.trim() === "2" && people.value.trim() > 2) {
        errorBox.textContent += "\nPrivate package cannot have more than two people!";
        event.preventDefault();
        packages.style.border = "2px red solid";            
        people.style.border = "2px red solid";                    
    }
    errorBox.style.border = "2px red solid";
}

/* Clear the boxes */
function boxClearer(event) {
    errorBox.textContent = "";
    errorBox.style.border = "";
    name.style.border = "";
    packages.style.border = "";
    people.style.border = "";
    errorBox.style.border = "";
}

/* Run the validateForm every time the form is submitted */
form.addEventListener("submit", validateForm);

/* Run the boxes every time the reset button is pressed */
form.addEventListener("reset", boxClearer);