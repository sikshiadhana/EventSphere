
// =================================
// EVENTSPHERE - AUTHENTICATION UI
// =================================

// Show / hide password
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", () => {
        const hidden = passwordInput.type === "password";

        passwordInput.type = hidden ? "text" : "password";
        togglePassword.textContent = hidden ? "Hide" : "Show";
    });
}


// Display messages
function showMessage(message, type) {
    const messageBox = document.getElementById("authMessage");

    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = "auth-message " + type;
}


// Student registration form
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!registerForm.reportValidity()) return;

        const name = document.getElementById("name").value.trim();
        const collegeId = document.getElementById("collegeId").value.trim();
        const email = document.getElementById("email").value.trim();
        const department = document.getElementById("department").value;
        const password = document.getElementById("password").value;
        const terms = document.getElementById("terms").checked;

        if (name.length < 2 || !collegeId || !department || !email) {
            showMessage("Please complete all required fields.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (!terms) {
            showMessage("Please accept the terms and conditions.", "error");
            return;
        }

        showMessage(
            "Frontend validation successful! Backend registration will be connected next.",
            "success"
        );
    });
}


// Student login form
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!loginForm.reportValidity()) return;

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            showMessage("Please enter your email and password.", "error");
            return;
        }

        showMessage(
            "Form validation successful! Backend login will be connected next.",
            "success"
        );
    });
}
