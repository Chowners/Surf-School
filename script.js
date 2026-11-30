/* Script to validate the form in booking.html */

/* Get needed elements */
const form = document.getElementById("form");
const packages = document.getElementById("packages");
const name = document.getElementById("name");
const people = document.getElementById("people");
const errorBox = document.getElementById("errorBox");
const resetButton = document.getElementById("resetButton");
const summaryBox = document.getElementById("summaryBox");

/* Check the form when user tries to submit it */
function validateForm(event) {
    event.preventDefault();
    errorBox.textContent = "";
    name.style.border = "";
    packages.style.border = "";
    people.style.border = "";
    errorBox.style.border = "";    
    // trim() removes spaces from start and end
    if (name.value.trim() === "") {
        errorBox.textContent += "\nNo name entered!";
        name.style.border = "2px red solid";  
        errorBox.style.border = "2px red solid";          
        return;
    }
    if (packages.value.trim() === "") {
        errorBox.textContent += "\nNo package selected!";
        packages.style.border = "2px red solid";            
        errorBox.style.border = "2px red solid";
        return;
    }
    if (people.value < 1 || people.value > 8 || people.value % 1 !== 0) {
        errorBox.textContent += "\nEnter between 1 and 8 people!";
        people.style.border = "2px red solid"; 
        errorBox.style.border = "2px red solid";
        return;           
    }
    if (packages.value.trim() === "2" && people.value.trim() > 2) {
        errorBox.textContent += "\nPrivate package cannot have more than two people!";
        packages.style.border = "2px red solid";            
        people.style.border = "2px red solid";  
        errorBox.style.border = "2px red solid";
        return;                
    }
    calculatePrice(form);
}

/* Calculate the price per person */
function calculatePrice(form) {
    let message;
    if (people.value.trim() < 5) {
        switch (packages.value.trim()) {
            case "1":
                message = "£35 per person!";
                break;
            case "2":
                message = "£65 per person!";
                break;
            case "3":
                message = "£30 per person!";
                break;
            default:
                message = "Enter a value!";
        }
        summaryBox.value = message;
    } else {
        switch (packages.value.trim()) {
            case "1":
                message = "£32.5 per person!";
                break;
            case "2":
                message = "£59.5 per person!";
                break;
            case "3":
                message = "£27 per person!";
                break;
            default:
                message = "Enter a value!";
        }
        summaryBox.value = message;        
    }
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

/* Reset the boxes every time the reset button is pressed */
form.addEventListener("reset", boxClearer);