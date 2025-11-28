const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});


function getAll(x) {
    return document.querySelectorAll(x);
}
function log(x) {
    return console.log(x);
}
function showAlert(title, comment, icon, btn) {
    swal(title, comment, {
        icon,
        buttons: {
            confirm: {
                className: "btn btn-" + btn
            }
        }
    })

}
let userList = JSON.parse(localStorage.getItem("userList")) || [];
const userForm = document.querySelector(".signup-form");
userForm.onsubmit = function (event) {
    event.preventDefault();  //this stops the page from reloading after a form has been submitted
    let formReport = document.querySelector(".form-report");
    let username = document.querySelector("#username").value;
    let password = document.querySelector("#password").value;
    let email = document.querySelector("#email").value;
    // let address= document.querySelector("#address").value;
    let confirmPassword = document.querySelector("#confirm-password").value;
    if (password !== confirmPassword) {
        // formReport.innerHTML = `<p style="text-align: center; color: white; background: crimson; border-radius: 10px">Password does not match!</p>`;
        showAlert(`Passwords do not match`, "Please check and try again...", "error", "danger")
    }
    else {
        // formReport.innerHTML = `<p style="text-align: center; color: white; background: teal; border-radius: 10px">Welcome ${username}. Glad to have you on board</p>`;
        showAlert(`Account successfully created`, `Welcome ${username}!`, `success`, `success`)
        localStorage.setItem("userList", JSON.stringify([...userList, { id: Date.now(), username: username.toLowerCase(), password, email }]));//JSON is an acronym that stands for JavaScript Object Notation
        userForm.reset();
        setTimeout(() => {
            formReport.innerHTML = "";
            userForm.querySelector(".toggle-form").click();
        }, 1500);
    }
}


const loginForm = document.querySelector(".login-form");
loginForm.onsubmit = function (event) {
    event.preventDefault();
    let logUsername = document.querySelector("#login-username").value;
    let loginPassword = document.querySelector("#login-password").value;
    const userList = JSON.parse(localStorage.getItem("userList")) || [];
    const findUser = userList.filter(user => {
        return logUsername.toLowerCase() == user.username && loginPassword == user.password
    })
    // Inside the successful login block
    if (findUser.length > 0) {
        // logReport.innerHTML = `<p style="text-align: center; color: white; background: #09dba0; border-radius: 10px"></p>`
        showAlert(`Welcome ${logUsername}!`, "Redirecting in few seconds...", "success", "success")
        localStorage.setItem("loggedInUser", logUsername.toLowerCase()); // Save username to localStorage
        setTimeout(() => {
            this.reset();
            location.replace("reviewer.html"); // Redirect to the dashboard
        }, 1500);
    }

    else {
        // logReport.innerHTML = `<p style="text-align: center; color: white; background: crimson; border-radius: 10px"></p>`
        showAlert(`Incorrect Username/Password!`, "Please check and try again...", "error", "danger")
    }
}
