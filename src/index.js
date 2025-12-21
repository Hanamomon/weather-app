async function getWeatherData (location, unit = "metric") {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PHARSCMG9ZV4VK44296VYZQTS&unitGroup=${unit}`);
        if (!response.ok) {
            throw new Error(`${response.status}: Invalid location.`);
        }
        const weatherData = await response.json();
        console.log(weatherData);
        return weatherData;
    } catch (err) {
        console.error(err);
    }
}
