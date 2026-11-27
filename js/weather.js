/*
==================================================
NAIJA WEATHER APP
File: weather.js

Purpose:
1. Search Nigerian locations.
2. Request weather data from Open-Meteo.
3. Display current weather.
4. Display a 7-day forecast.

Weather API:
https://api.open-meteo.com/v1/forecast

Geocoding API:
https://geocoding-api.open-meteo.com/v1/search
==================================================
*/

// ================================================
// 1. SELECT DASHBOARD ELEMENTS
// ================================================

const tomorrowHigh = document.getElementById("tomorrowHigh");

const tomorrowLow = document.getElementById("tomorrowLow");

const tomorrowCondition = document.getElementById("tomorrowCondition");

const tomorrowIcon = document.getElementById("tomorrowIcon");

const locationName = document.getElementById("locationName");

const currentTemperature = document.getElementById("currentTemperature");

const currentCondition = document.getElementById("currentCondition");

const currentDate = document.getElementById("currentDate");

const currentWeatherIcon = document.getElementById("currentWeatherIcon");

const currentWind = document.getElementById("currentWind");

const currentHumidity = document.getElementById("currentHumidity");

const currentRain = document.getElementById("currentRain");

const locationSearch = document.getElementById("locationSearch");

const searchLocationBtn = document.getElementById("searchLocationBtn");

const forecastList = document.getElementById("forecastList");

// ================================================
// 2. WEATHER CODE INFORMATION
// ================================================

function getWeatherInformation(code) {
  const weatherCodes = {
    0: {
      condition: "Clear sky",
      icon: "bi-sun-fill",
    },

    1: {
      condition: "Mainly clear",
      icon: "bi-sun-fill",
    },

    2: {
      condition: "Partly cloudy",
      icon: "bi-cloud-sun-fill",
    },

    3: {
      condition: "Overcast",
      icon: "bi-cloud-fill",
    },

    45: {
      condition: "Fog",
      icon: "bi-cloud-fog-fill",
    },

    48: {
      condition: "Depositing rime fog",
      icon: "bi-cloud-fog-fill",
    },

    51: {
      condition: "Light drizzle",
      icon: "bi-cloud-drizzle-fill",
    },

    53: {
      condition: "Moderate drizzle",
      icon: "bi-cloud-drizzle-fill",
    },

    55: {
      condition: "Dense drizzle",
      icon: "bi-cloud-drizzle-fill",
    },

    61: {
      condition: "Slight rain",
      icon: "bi-cloud-rain-fill",
    },

    63: {
      condition: "Moderate rain",
      icon: "bi-cloud-rain-fill",
    },

    65: {
      condition: "Heavy rain",
      icon: "bi-cloud-rain-fill",
    },

    71: {
      condition: "Slight snowfall",
      icon: "bi-snow",
    },

    73: {
      condition: "Moderate snowfall",
      icon: "bi-snow",
    },

    75: {
      condition: "Heavy snowfall",
      icon: "bi-snow",
    },

    80: {
      condition: "Slight rain showers",
      icon: "bi-cloud-rain-fill",
    },

    81: {
      condition: "Moderate rain showers",
      icon: "bi-cloud-rain-fill",
    },

    82: {
      condition: "Violent rain showers",
      icon: "bi-cloud-lightning-rain-fill",
    },

    95: {
      condition: "Thunderstorm",
      icon: "bi-cloud-lightning-rain-fill",
    },

    96: {
      condition: "Thunderstorm with hail",
      icon: "bi-cloud-lightning-rain-fill",
    },

    99: {
      condition: "Thunderstorm with heavy hail",
      icon: "bi-cloud-lightning-rain-fill",
    },
  };

  return (
    weatherCodes[code] || {
      condition: "Weather unavailable",
      icon: "bi-cloud-fill",
    }
  );
}

// ================================================
// 3. SEARCH FOR A LOCATION
// ================================================

async function searchLocation(placeName) {
  const searchTerm = placeName.trim();

  if (!searchTerm) {
    UI.showErrorMessage(forecastList, "Please enter a location.");
    return;
  }

  UI.showPageLoader();

  try {
    const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search";

    const geocodingParams = new URLSearchParams({
      name: `${searchTerm}, Nigeria`,
      count: "10",
      language: "en",
      format: "json",
    });

    const response = await fetch(`${geocodingURL}?${geocodingParams}`);

    if (!response.ok) {
      throw new Error("Location search failed.");
    }

    const data = await response.json();

    console.log("Location API response:", data);

    const selectedLocation = data.results?.find(
      (location) => location.country_code === "NG",
    );

    if (!selectedLocation) {
      const stateCapitals = {
        Rivers: "Port Harcourt",
        Lagos: "Ikeja",
        FCT: "Abuja",
        Abuja: "Abuja",
        Imo: "Owerri",
        Enugu: "Enugu",
        Anambra: "Awka",
        Oyo: "Ibadan",
        Kano: "Kano",
        Kaduna: "Kaduna",
        Delta: "Asaba",
        Edo: "Benin City",
        Ogun: "Abeokuta",
        Osun: "Osogbo",
        Ondo: "Akure",
        "Cross River": "Calabar",
        "Akwa Ibom": "Uyo",
      };

      const capital = stateCapitals[searchTerm];

      if (capital) {
        return searchLocation(capital);
      }

      throw new Error(`No Nigerian location found for "${searchTerm}".`);
    }

    if (!selectedLocation) {
      throw new Error(`No Nigerian location found for "${searchTerm}".`);
    }

    await getWeather(
      selectedLocation.latitude,
      selectedLocation.longitude,
      selectedLocation.name,
      selectedLocation.admin1 || "Nigeria",
    );
  } catch (error) {
    console.error("Location search error:", error);

    UI.showErrorMessage(
      forecastList,
      error.message || "Unable to search for this location.",
    );
  } finally {
    UI.hidePageLoader();
  }
}

// ================================================
// 4. FETCH WEATHER DATA
// ================================================

async function getWeather(latitude, longitude, place, region) {
  UI.showPageLoader();

  try {
    const weatherURL = "https://api.open-meteo.com/v1/forecast";

    const weatherParams = new URLSearchParams({
      latitude: latitude,

      longitude: longitude,

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "precipitation",
        "rain",
        "weather_code",
        "wind_speed_10m",
      ].join(","),

      hourly: "precipitation_probability",

      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_probability_max",
      ].join(","),

      timezone: "auto",

      forecast_days: "7",
    });

    const weatherResponse = await fetch(`${weatherURL}?${weatherParams}`);

    if (!weatherResponse.ok) {
      throw new Error("Unable to retrieve weather data.");
    }

    const weatherData = await weatherResponse.json();

    displayCurrentWeather(weatherData, place, region);

    displayWeeklyForecast(weatherData);
  } catch (error) {
    console.error("Weather API error:", error);

    UI.showErrorMessage(
      forecastList,
      error.message || "Unable to load weather information.",
    );
  } finally {
    UI.hidePageLoader();
  }
}

// ================================================
// 5. DISPLAY CURRENT WEATHER
// ================================================

function displayCurrentWeather(data, place, region) {
  const current = data.current;

  const weatherInfo = getWeatherInformation(current.weather_code);

  currentTemperature.textContent = `${Math.round(current.temperature_2m)}°`;

  currentCondition.textContent = weatherInfo.condition;

  currentDate.textContent = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  currentWind.textContent = `${current.wind_speed_10m} km/h`;

  currentHumidity.textContent = `${current.relative_humidity_2m}%`;

  currentRain.textContent = `${data.hourly.precipitation_probability[0]}%`;

  currentWeatherIcon.className = `bi ${weatherInfo.icon}`;
}

// ================================================
// 6. DISPLAY 7-DAY FORECAST
// ================================================

function displayWeeklyForecast(data) {
  const daily = data.daily;

  // Tomorrow is the second item in the daily forecast.
  // Index 0 represents today.

  const tomorrowIndex = 1;

  const tomorrowWeather = getWeatherInformation(
    daily.weather_code[tomorrowIndex],
  );

  if (tomorrowHigh && tomorrowLow) {
    tomorrowHigh.textContent = `${Math.round(daily.temperature_2m_max[tomorrowIndex])}°`;

    tomorrowLow.textContent = `${Math.round(daily.temperature_2m_min[tomorrowIndex])}°`;
  }

  if (tomorrowCondition) {
    tomorrowCondition.textContent = tomorrowWeather.condition;
  }

  if (tomorrowIcon) {
    tomorrowIcon.className = `bi ${tomorrowWeather.icon}`;
  }

  forecastList.innerHTML = "";

  daily.time.forEach((date, index) => {
    const weatherInfo = getWeatherInformation(daily.weather_code[index]);

    const forecastRow = document.createElement("div");

    forecastRow.className = "forecast-row";

    const day = new Date(`${date}T12:00:00`).toLocaleDateString("en-NG", {
      weekday: "short",
    });

    const dayElement = document.createElement("span");

    dayElement.className = "forecast-day";

    dayElement.textContent = day;

    const iconElement = document.createElement("i");

    iconElement.className = `bi ${weatherInfo.icon}`;

    iconElement.setAttribute("aria-hidden", "true");

    const conditionElement = document.createElement("span");

    conditionElement.className = "forecast-condition";

    conditionElement.textContent = weatherInfo.condition;

    const temperatureElement = document.createElement("strong");

    const maximum = Math.round(daily.temperature_2m_max[index]);

    const minimum = Math.round(daily.temperature_2m_min[index]);

    temperatureElement.textContent = `${maximum}° / ${minimum}°`;

    forecastRow.append(
      dayElement,
      iconElement,
      conditionElement,
      temperatureElement,
    );

    forecastList.appendChild(forecastRow);
  });
}

// ================================================
// 7. SEARCH BUTTON
// ================================================

if (searchLocationBtn && locationSearch) {
  searchLocationBtn.addEventListener("click", function () {
    searchLocation(locationSearch.value);
  });

  locationSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();

      searchLocation(locationSearch.value);
    }
  });
}

// ================================================
// 8. STATE CAPITAL SELECTION
// ================================================

if (stateSelect) {
  stateSelect.addEventListener("change", function () {
    const selectedCapital = this.value;

    if (selectedCapital) {
      searchLocation(selectedCapital);
    }
  });
}

// ================================================
// 9. LOAD DEFAULT WEATHER
// ================================================

searchLocation("Port Harcourt");
