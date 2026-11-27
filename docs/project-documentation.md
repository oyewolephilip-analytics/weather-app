# Project Documentation

## 1. Project Overview

Naija Weather is a frontend weather application designed to display current weather conditions and forecasts for locations in Nigeria.

The application uses HTML, CSS, Bootstrap, and JavaScript.

## 2. File Responsibilities

### index.html

Contains the weather dashboard interface.

It includes:

- Current weather section
- Location search
- Nigerian state selector
- Tomorrow's forecast
- Weekly forecast
- Weather data attribution

### login.html

Contains the login form.

The form collects an email address and password.

### signup.html

Contains the account registration form.

The form collects:

- Full name
- Email address
- Password
- Confirm password

### reset-password.html

Contains the password-reset request form.

A real password-reset process requires a backend and email service.

### css/style.css

Contains the custom styling for:

- Dashboard layout
- Weather cards
- Authentication forms
- Loading spinners
- Responsive breakpoints
- Buttons and inputs

### js/ui.js

Contains reusable interface functions.

Examples:

- showPageLoader()
- hidePageLoader()
- setButtonLoading()
- showWeatherLoader()
- showErrorMessage()
- showSuccessMessage()

### js/locations.js

Contains the Nigerian states and their capital cities.

It populates the state selector.

### js/weather.js

Contains the weather application logic.

It:

1. Searches for locations.
2. Retrieves latitude and longitude.
3. Requests weather information.
4. Displays current weather.
5. Displays the forecast.

### js/auth.js

Contains frontend authentication form behaviour.

It handles:

- Form submission
- Password visibility
- Basic validation
- Loading button states
- Feedback messages

## 3. Application Flow

1. The user opens the dashboard.
2. The application searches for the default location.
3. The geocoding API returns coordinates.
4. The weather API returns forecast data.
5. JavaScript updates the dashboard.
6. The user can search for another Nigerian location.

## 4. Error Handling

The application displays an error when:

- A location cannot be found.
- The API request fails.
- The internet connection is unavailable.
- The weather response cannot be processed.

## 5. Security Considerations

The frontend does not provide secure authentication.

A production version should use:

- A backend server
- Secure password hashing
- Server-side validation
- Secure session or token handling
- Password-reset tokens
- Rate limiting
- HTTPS

Never store user passwords in localStorage.

## 6. Maintenance

When changing the application:

1. Identify the file responsible for the feature.
2. Make the change.
3. Test the feature.
4. Check the browser console.
5. Update the documentation if necessary.
6. Commit the change to Git.
