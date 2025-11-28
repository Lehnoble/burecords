// Function to open the registration popup
function openFormPopup() {
    document.getElementById('registrationPopup').style.display = 'flex';
    document.body.style.overflow = 'hidden' // Prevent scrolling
}

// Function to close the registration popup
function closeFormPopup() {
    document.getElementById('registrationPopup').style.display = 'none';
    document.body.style.overflow = 'auto'; // Allow scrolling
}

// Add an event listener to the "Submit a Proposal" button
document.querySelector('.submit-proposal').addEventListener('click', openFormPopup);



// Dropdown
