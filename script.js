const signinBtn = document.getElementById('signin-btn');
const email = document.getElementById('email');
const password = document.getElementById('password');

signinBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (email.value == "" || password.value == "") {
        alert("Invalid Details. Please Input requirements.");
    } else {
        alert("You are logged in successfully");
    }
});