/*
=========================================
NAIJA WEATHER APP
File: ui.js

Purpose:
Handles reusable user interface functions,
including loading indicators and messages.
=========================================
*/

// ========================================
// 1. SELECT THE FULL PAGE LOADER
// ========================================

const pageLoader = document.getElementById("pageLoader");

// ========================================
// 2. SHOW THE FULL PAGE LOADER
// ========================================

function showPageLoader() {
  if (pageLoader) {
    pageLoader.classList.remove("d-none");
  }
}

// ========================================
// 3. HIDE THE FULL PAGE LOADER
// ========================================

function hidePageLoader() {
  if (pageLoader) {
    pageLoader.classList.add("d-none");
  }
}

// ========================================
// 4. CONTROL BUTTON LOADING
// ========================================

function setButtonLoading(button, isLoading, loadingText = "Loading...") {
  // Stop if the button does not exist
  if (!button) {
    return;
  }

  // Save the original button text once
  if (!button.dataset.originalText) {
    button.dataset.originalText = button.innerHTML;
  }

  if (isLoading) {
    button.disabled = true;

    button.innerHTML = `
            <span class="button-spinner"
                  aria-hidden="true"></span>
            ${loadingText}
        `;
  } else {
    button.disabled = false;

    button.innerHTML = button.dataset.originalText;
  }
}

// ========================================
// 5. SHOW WEATHER LOADING MESSAGE
// ========================================

function showWeatherLoader(container) {
  if (!container) {
    return;
  }

  container.innerHTML = `
        <div class="weather-loader" role="status">

            <div class="custom-spinner"></div>

            <p>Fetching weather information...</p>

            <span class="visually-hidden">
                Please wait while weather data loads.
            </span>

        </div>
    `;
}

// ========================================
// 6. DISPLAY ERROR MESSAGE
// ========================================

function showErrorMessage(container, message) {
  if (!container) {
    return;
  }

  const alert = document.createElement("div");

  alert.className = "alert alert-danger";

  alert.setAttribute("role", "alert");

  // Use textContent so API messages are treated as plain text
  alert.textContent = message;

  container.replaceChildren(alert);
}

function showSuccessMessage(container, message) {
  if (!container) {
    return;
  }

  const alert = document.createElement("div");

  alert.className = "alert alert-success";

  alert.setAttribute("role", "status");

  alert.textContent = message;

  container.replaceChildren(alert);
}

// ========================================
// 8. MAKE FUNCTIONS AVAILABLE TO OTHER FILES
// ========================================

window.UI = {
  showPageLoader,
  hidePageLoader,
  setButtonLoading,
  showWeatherLoader,
  showErrorMessage,
  showSuccessMessage,
};
