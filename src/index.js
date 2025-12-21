async function getWeatherData (location, unit = "metric") {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PHARSCMG9ZV4VK44296VYZQTS&unitGroup=${unit}`);
        if (!response.ok) {
            throw new Error(`${response.status}`);
        }
        const weatherData = await response.json();
        console.log(weatherData);
        return weatherData;
    } catch (err) {
        if (err.message === "400") {
            console.error("Invalid location.");
        } else {
            console.error("Error:", err.message);
        }
        return null;
    }
}

async function processWeatherData (weatherData) {
    const data = await weatherData;
    if (!data) {
        return null;
    }
    const {address, description, currentConditions} = data
    const {conditions, temp, feelslike, uvindex, sunset, sunrise} = currentConditions;
    const dataObj = {
        address,
        description,
        conditions,
        temp,
        feelsLike: feelslike,
        uvIndex: uvindex,
        sunset,
        sunrise,
    }
    return dataObj;
}

processWeatherData(getWeatherData("london")).then(data => console.log(data));

const searchBar = document.querySelector("input");
const searchBtn = document.querySelector("button");

searchBtn.addEventListener("click", e => {
    e.preventDefault();
    processWeatherData(getWeatherData(searchBar.value));
})