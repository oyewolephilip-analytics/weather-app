# Naija Weather App

A responsive weather application that allows users to check current weather conditions and forecasts for Nigerian cities and state capitals.

## Features

- Current weather information
- 7-day weather forecast
- Search Nigerian cities
- Select Nigerian states and their capitals
- Temperature, humidity, wind speed, and rain probability
- Responsive layout for mobile, tablet, and desktop
- Loading spinners
- Error messages and retry support
- Login, sign-up, and password-reset interfaces

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- JavaScript
- Open-Meteo Weather API
- Open-Meteo Geocoding API

## Project Structure

```text
naija-weather-app/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   ├── locations.js
│   ├── ui.js
│   └── weather.js
├── docs/
│   ├── api-documentation.md
│   └── project-documentation.md
├── index.html
├── login.html
├── signup.html
├── reset-password.html
├── README.md
└── .gitignore
```

## Getting Started

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select Open with Live Server.

The application requires an internet connection to retrieve weather data.

## Weather API

This project uses Open-Meteo.

Weather API:
https://api.open-meteo.com/v1/forecast

Geocoding API:
https://geocoding-api.open-meteo.com/v1/search

No API key is required for the free non-commercial usage described by Open-Meteo.

Weather data is provided by Open-Meteo:
https://open-meteo.com/

## Authentication Notice

The login, sign-up, and password-reset pages currently demonstrate frontend form behaviour only.

They do not provide real account authentication, secure account creation, or password-reset emails.

A backend authentication service is required before using these features with real users.

Passwords must never be stored in plain text or in browser localStorage.

## Documentation

Additional developer documentation is available in the `docs/` directory.

- [Project Documentation](docs/project-documentation.md)
- [API Documentation](docs/api-documentation.md)

## Future Improvements

- Backend authentication
- Database integration
- Secure password reset
- User weather preferences
- Favourite locations
- Weather alerts
- Improved location search

## License

This project is created for learning and portfolio development.
