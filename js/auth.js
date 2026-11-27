/*
==================================================
NAIJA WEATHER APP
File: auth.js

Purpose:
Handles frontend authentication form behaviour.

Important:
This is frontend demonstration logic only.
It does not create secure accounts, authenticate
users, or send real password-reset emails.
==================================================
*/

// ================================================
// 1. REUSABLE AUTHENTICATION MESSAGE
// ================================================

function displayAuthMessage(containerId, message, type) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  if (!message) {
    container.replaceChildren();
    return;
  }

  // Clear the previous message
  container.textContent = "";

  // Create a Bootstrap alert element
  const alert = document.createElement("div");

  alert.className = `alert alert-${type}`;

  alert.setAttribute("role", "alert");

  // Insert the message as plain text
  alert.textContent = message;

  container.appendChild(alert);
}

// ================================================
// 2. SHOW OR HIDE PASSWORD
// ================================================

document.querySelectorAll("[data-toggle-password]").forEach((button) => {
  button.addEventListener("click", function () {
    const inputId = this.dataset.togglePassword;

    const passwordInput = document.getElementById(inputId);

    const icon = this.querySelector("i");

    if (!passwordInput || !icon) {
      return;
    }

    if (passwordInput.type === "password") {
      passwordInput.type = "text";

      icon.classList.remove("bi-eye");
      icon.classList.add("bi-eye-slash");

      this.setAttribute("aria-label", "Hide password");
    } else {
      passwordInput.type = "password";

      icon.classList.remove("bi-eye-slash");
      icon.classList.add("bi-eye");

      this.setAttribute("aria-label", "Show password");
    }
  });
});

// ================================================
// 3. LOGIN FORM
// ================================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    console.log("submitted");

    const email = document
      .getElementById("loginEmail")
      .value.trim()
      .toLowerCase();

    const password = document.getElementById("loginPassword").value;
    const loginButton = document.getElementById("loginButton");

    displayAuthMessage("loginMessage", "", "danger");

    if (!email || !password) {
      displayAuthMessage(
        "loginMessage",
        "Please enter your email and password.",
        "danger",
      );
      return;
    }

    const users = JSON.parse(localStorage.getItem("weatherUsers")) || [];

    const user = users.find(function (user) {
      return user.email === email && user.password === password;
    });

    if (!user) {
      displayAuthMessage(
        "loginMessage",
        "Incorrect email or password.",
        "danger",
      );
      return;
    }

    UI.setButtonLoading(loginButton, true, "Signing in...");

    localStorage.setItem("weatherLoggedInUser", user.email);

    await new Promise((resolve) => setTimeout(resolve, 700));

    console.log("before redirect");

    window.location.href = "../index.html";

    console.log("after redirect");
  });
}

// ================================================
// 4. SIGN-UP FORM
// ================================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document
      .getElementById("signupEmail")
      .value.trim()
      .toLowerCase();

    const password = document.getElementById("signupPassword").value;

    const signupButton = document.getElementById("signupButton");

    if (!name || !email || !password) {
      displayAuthMessage(
        "signupMessage",
        "Please fill in all fields.",
        "danger",
      );
      return;
    }

    let users = JSON.parse(localStorage.getItem("weatherUsers")) || [];

    const existingUser = users.find(function (user) {
      return user.email === email;
    });

    if (existingUser) {
      displayAuthMessage(
        "signupMessage",
        "This email is already registered. Please log in.",
        "danger",
      );
      return;
    }

    users.push({
      name: name,
      email: email,
      password: password,
    });

    localStorage.setItem("weatherUsers", JSON.stringify(users));

    UI.setButtonLoading(signupButton, false);

    window.location.href = "login.html";
  });
}

// ================================================
// 5. RESET PASSWORD FORM
// ================================================

const resetForm = document.getElementById("resetPasswordForm");

if (resetForm) {
  resetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document
      .getElementById("resetEmail")
      .value.trim()
      .toLowerCase();

    const newPassword = document.getElementById("resetNewPassword").value;

    if (!email || !newPassword) {
      displayAuthMessage(
        "resetMessage",
        "Please enter your email and new password.",
        "danger",
      );
      return;
    }

    let users = JSON.parse(localStorage.getItem("weatherUsers")) || [];

    const user = users.find(function (user) {
      return user.email === email;
    });

    if (!user) {
      displayAuthMessage(
        "resetMessage",
        "No account was found with this email.",
        "danger",
      );
      return;
    }

    user.password = newPassword;

    localStorage.setItem("weatherUsers", JSON.stringify(users));

    displayAuthMessage(
      "resetMessage",
      "Password changed successfully. Redirecting to login...",
      "success",
    );

    setTimeout(function () {
      window.location.href = "login.html";
    }, 1200);
  });
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", function () {
    localStorage.removeItem("weatherLoggedInUser");

    window.location.href = "login.html";
  });
}
