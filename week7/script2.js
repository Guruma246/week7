const form = document.getElementById("registrationForm");

// Fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Error message elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const successMessage = document.getElementById("successMessage");

// Validation functions
function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        return false;
    }
    nameError.textContent = "";
    return true;
}

function validateEmail() {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;
    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email.";
        return false;
    }
    emailError.textContent = "";
    return true;
}

function validatePassword() {
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordPattern.test(passwordInput.value)) {
        passwordError.textContent = "Password must be at least 6 chars, contain a number & uppercase letter.";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === "") {
        confirmPasswordError.textContent = "Passwords do not match.";
        return false;
    }
    confirmPasswordError.textContent = "";
    return true;
}

// Live validation as user types
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

// Form submit event
form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop form from refreshing

    const isValid =
        validateName() &
        validateEmail() &
        validatePassword() &
        validateConfirmPassword();

    if (isValid) {
        successMessage.classList.remove("hidden");
        form.reset();
    } else {
        successMessage.classList.add("hidden");
    }
});
// Form Reset
document.getElementById("resetBtn").addEventListener("click", () => {
    form.reset();
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    successMessage.classList.add("hidden");
});
// Form Reset Button