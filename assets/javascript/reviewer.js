const loggedInUser = localStorage.getItem("loggedInUser");
if (loggedInUser) {
    document.getElementById('userGreeting').innerText = `${loggedInUser}`;
}


// Open the modal when the logout link is clicked
document.getElementById('logoutBtn').addEventListener('click', function (event) {
    event.preventDefault();
    openModal();
});

// Function to open the modal
function openModal() {
    document.getElementById('logoutModal').style.display = 'block';
}

// Function to close the modal
function closeModal() {
    document.getElementById('logoutModal').style.display = 'none';
}

// Function to confirm logout
function confirmLogout() {
    // Clear the session and redirect to the login page
    localStorage.removeItem("loggedInUser");
    window.location.href = "./signup.html"; // Adjust the URL to your login page
}

