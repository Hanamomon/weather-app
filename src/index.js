import "./styles.css";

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
    const {resolvedAddress, description, currentConditions} = data
    const {conditions, temp, feelslike, uvindex, sunset, sunrise} = currentConditions;
    const dataObj = {
        address: resolvedAddress,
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

async function displayWeatherData (processedWeatherData) {
    const processedData = await processedWeatherData;
    if (!processedData) {
        return null;
    }

    const addressDiv = document.querySelector("#location-name > div + div");
    const currentDiv = document.querySelector("#current-temp > div + div");
    const feelsLikeDiv = document.querySelector("#current-feelslike > div + div");
    const conditionDiv = document.querySelector("#condition-info > div");
    const conditionIcon = document.querySelector("#condition-info > img");
    const descriptionDiv = document.querySelector("#weather-description > div + div");
    const sunriseDiv = document.querySelector("#current-sunrise > div + div");
    const sunsetDiv = document.querySelector("#current-sunset > div + div");
    const uvDiv = document.querySelector("#current-uv > div + div");

    addressDiv.textContent = processedData.address[0].toUpperCase() + processedData.address.slice(1);
    currentDiv.textContent = processedData.temp + "°C";
    feelsLikeDiv.textContent = processedData.feelsLike + "°C";
    conditionDiv.textContent = processedData.conditions;
    console.log(processedData.conditions.search(/[C,c]loud/) !== -1);
    if (processedData.conditions.search(/[R,r]ain/) !== -1) {
        const image = await import("./icons/rainy.svg");
        conditionIcon.src = image.default;
    }
    else if (processedData.conditions.search(/[S,s]now/) !== -1) {
        const image = await import("./icons/snow.svg");
        conditionIcon.src = image.default; 
    }
    else if (processedData.conditions.search(/[C,c]loud|[O,o]vercast/) !== -1) {
        const image = await import("./icons/cloudy.svg");
        conditionIcon.src = image.default; 
    }
    else if (processedData.conditions.search(/[C,c]lear/) !== -1) {
        const image = await import("./icons/clear.svg");
        conditionIcon.src = image.default; 
    }

    descriptionDiv.textContent = processedData.description;
    sunriseDiv.textContent = processedData.sunrise;
    sunsetDiv.textContent = processedData.sunset;
    uvDiv.textContent = processedData.uvIndex;
}

processWeatherData(getWeatherData("london")).then(data => console.log(data));

const searchBar = document.querySelector("input");
const searchBtn = document.querySelector("button");

searchBtn.addEventListener("click", e => {
    e.preventDefault();
    displayWeatherData(processWeatherData(getWeatherData(searchBar.value)));
})