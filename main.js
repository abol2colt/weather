const cityName = document.getElementById("city-name");
const temp = document.getElementById("temperature");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const errorMessage = document.getElementById("error-message");
const windCity = document.getElementById("wind-city");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const weatherCard = document.getElementById("weather-card");
const weatherIcon = document.getElementById("weather-icon");
const updateUI = (data) => {
      cityName.innerText = data.name;
      temp.innerText = `temp: ${data.main.temp} °C`;
      windCity.innerText = `Wind Speed: ${data.wind.speed} m/s`;
      description.innerText = `Description: ${data.weather[0].description}`;
      humidity.innerText = `Humidity: ${data.main.humidity}%`;
      errorMessage.innerText = "";
      weatherCard.style.display = "block";
};
const changeBackground = (mainWeather) => {
   switch (mainWeather) {
        case "Clear":
          weatherIcon.innerText = "☀️";
          document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1640888760062-731cf8fa1412?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2xlYXIlMjBza3l8ZW58MHx8MHx8fDA%3D')";
          break;
    case "Clouds":
        weatherIcon.innerText = "☁️";
        document.body.style.backgroundImage =
          "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xvdWRzJTIwc2t5fGVufDB8fDB8fHww')";
        break;
    case "Rain":
        weatherIcon.innerText = "🌧️";
        document.body.style.backgroundImage =
          "url('https://images.unsplash.com/photo-1511634829096-045a111727eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJhaW58ZW58MHx8MHx8fDA%3D')";
        break;
}};
const getWeather = async (city) => {
  const apiKey = "f861e640744d71403990c691503dc865";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    updateUI(data);
    changeBackground(data.weather[0].main);
    
  } catch (error) {
    cityName.innerText = "City not found";
    temp.innerText = "متاسفانه شهر مورد نظر یافت نشد";
  }
};
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    errorMessage.innerText = "Please enter a city name";
  }
});
cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") searchBtn.click();
});
