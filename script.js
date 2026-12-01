// Get the welcome screen
const welcomeScreen = document.getElementById("welcome-screen");

// Get the signup screen
const signupScreen = document.getElementById("signup-screen");

// Get the Create Account button
const showSignupButton = document.getElementById("show-signup");

// When the button is clicked
showSignupButton.addEventListener("click", function () {

    // Hide the welcome screen
    welcomeScreen.classList.add("hidden");

    // Show the signup screen
    signupScreen.classList.remove("hidden");

});

// Get the Create Account form
const signupForm = document.getElementById("signup-form");

// Get the Email Verification screen
const verificationScreen = document.getElementById("verification-screen");

// When the registration form is submitted
signupForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Hide the Create Account screen
    signupScreen.classList.add("hidden");

    // Display the Email Verification screen
    verificationScreen.classList.remove("hidden");

});

// Get all OTP input boxes
const otpInputs = document.querySelectorAll(".otp-input");

otpInputs.forEach((input, index) => {

    input.addEventListener("input", function () {

        // Allow numbers only
        this.value = this.value.replace(/[^0-9]/g, "");

        // Move to the next box
        if (this.value !== "" && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }

    });

    input.addEventListener("keydown", function (event) {

        // Move to the previous box when Backspace is pressed
        if (event.key === "Backspace" && this.value === "" && index > 0) {
            otpInputs[index - 1].focus();
        }

    });

});

// Get the Sign In button
const showLoginButton = document.getElementById("show-login");

// Get the Sign In screen
const loginScreen = document.getElementById("login-screen");

// Open Sign In screen when clicked
showLoginButton.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");

    loginScreen.classList.remove("hidden");

});


// Get the Create Account link on the Sign In screen
const backToSignup = document.getElementById("back-to-signup");

// Return to Create Account screen
backToSignup.addEventListener("click", function (event) {

    event.preventDefault();

    loginScreen.classList.add("hidden");

    signupScreen.classList.remove("hidden");

});

// Get the Sign In link on the Create Account screen
const signupToLogin = document.getElementById("signup-to-login");

// Open Sign In screen
signupToLogin.addEventListener("click", function (event) {

    event.preventDefault();

    signupScreen.classList.add("hidden");

    loginScreen.classList.remove("hidden");

});

// Get the verification form
const verificationForm = document.getElementById("verification-form");

// Handle email verification
verificationForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Check that all six OTP boxes are filled
    const enteredOTP = Array.from(otpInputs)
        .map(input => input.value)
        .join("");

    if (enteredOTP.length !== 6) {
        alert("Please enter your complete 6-digit verification code.");
        return;
    }

    // Open the Marketplace homepage
    window.location.href = "Marketplace/index.html";

});

function goCategory(name) {
  alert('You clicked: ' + name);
}

function viewAll() {
  alert('View All - we will open the full Browse Category page next');
}

