const btn = document.getElementById("searchBtn");
const inputcity = document.getElementById("cityName");

const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");

const locationBtn = document.getElementById("locationBtn");


// ===============================
// Display Weather Data
// ===============================

function displayWeather(result) {

    city.innerHTML = result.name;

    temperature.innerHTML =
        `${Math.round(result.main.temp)}°C`;

    weather.innerHTML =
        result.weather[0].description;

    humidity.innerHTML =
        `${result.main.humidity}%`;

    wind.innerHTML =
        `${result.wind.speed} m/s`;

    feelsLike.innerHTML =
        `${Math.round(result.main.feels_like)}°C`;

    pressure.innerHTML =
        `${result.main.pressure} hPa`;
}


// ===============================
// Search Weather By City
// ===============================

async function fetchData(cityName) {

    try {

        city.innerHTML = "Loading...";

        const response = await fetch(
            `/.netlify/functions/weather?city=${encodeURIComponent(cityName)}`
        );

        const result = await response.json();

        console.log("Weather Response:", result);

        if (!response.ok || result.cod !== 200) {

            city.innerHTML = "City Not Found ❌";

            temperature.innerHTML = "--°C";
            weather.innerHTML = "Please enter a valid city";

            humidity.innerHTML = "--%";
            wind.innerHTML = "-- m/s";
            feelsLike.innerHTML = "--°C";
            pressure.innerHTML = "-- hPa";

            return;
        }

        displayWeather(result);

    } catch (error) {

        console.log("Error:", error);

        city.innerHTML = "Something went wrong ❌";

        temperature.innerHTML = "--°C";
        weather.innerHTML = "Please try again";

        humidity.innerHTML = "--%";
        wind.innerHTML = "-- m/s";
        feelsLike.innerHTML = "--°C";
        pressure.innerHTML = "-- hPa";
    }
}


// ===============================
// Search Button
// ===============================

btn.addEventListener("click", () => {

    const cityName = inputcity.value.trim();

    if (cityName === "") {

        city.innerHTML = "Enter a city name";

        return;
    }

    fetchData(cityName);
});


// ===============================
// Press Enter
// ===============================

inputcity.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        btn.click();
    }
});


// ===============================
// Current Location
// ===============================

locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        city.innerHTML =
            "Geolocation is not supported ❌";

        return;
    }

    city.innerHTML =
        "Getting your location... 📍";

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;

            console.log("Latitude:", latitude);
            console.log("Longitude:", longitude);

            try {

                const response = await fetch(
                    `/.netlify/functions/weather?lat=${latitude}&lon=${longitude}`
                );

                const result = await response.json();

                console.log("Location Weather:", result);

                if (!response.ok || result.cod !== 200) {

                    city.innerHTML =
                        "Unable to get weather ❌";

                    return;
                }

                displayWeather(result);

            } catch (error) {

                console.log(error);

                city.innerHTML =
                    "Something went wrong ❌";
            }
        },

        (error) => {

            console.log(error);

            city.innerHTML =
                "Location permission denied ❌";
        }
    );
});