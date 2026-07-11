const weatherForm = document.querySelector(".Weather");
const cityInput = document.querySelector(".city");

const cityDisplay = document.querySelector(".cdisplay");
const tempDisplay = document.querySelector(".tempdisplay");
const humidityDisplay = document.querySelector(".humiditydisplay");

const apiKey = "fd129d52a9db1afef71d66105e5ff70c";

weatherForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        cityDisplay.textContent = "Enter a City";
        tempDisplay.textContent = "";
        humidityDisplay.textContent = "";
        return;
    }

    await getWeather(city);

});
// cityInput.addEventListener("keydown", (event) => {
//    if(/^[a-zA-Z]$/.test(event.key));
//     window.alert("Invalid");
// })
async function getWeather(city) {

    try {

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        console.log(url);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Could not fetch weather data");
        }

        const data = await response.json();

        console.log(data);

        displayWeather(data);

    }

    catch (error) {

        cityDisplay.textContent = error.message;
        tempDisplay.textContent = "";
        humidityDisplay.textContent = "";

        console.error(error);

    }

}

function displayWeather(data) {

    const cityName = data.name;

    const country = data.sys.country;

    const temperature = data.main.temp;

    const humidity = data.main.humidity;

    cityDisplay.textContent =
    `${cityName}, ${country}`;

    tempDisplay.textContent =
    `Temperature: ${temperature}°C`;

    humidityDisplay.textContent =
    `Humidity: ${humidity}%`;

}