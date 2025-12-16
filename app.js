var input = document.querySelector("#cityInput");
var search = document.querySelector("#searchBtn");
var cityName = document.querySelector("#cityName");
var date = document.querySelector("#date");
var weatherIcon = document.querySelector("#weatherIcon");
var condition = document.querySelector("#condition");
var temperature = document.querySelector("#temperature");
var highLow = document.querySelector("#highLow");
var detail = document.querySelector("#details");
var weatherApi = "c9c9a0cf68a59c26ed292dff3b99a820";

search.addEventListener("click", function (e) {
  e.preventDefault();

  let userInput = input.value.trim();

  if (userInput === "") {
    cityName.innerHTML = "Please enter a city name";
    return;
  }
  cityName.innerHTML = "Fetching weather...";

  date.innerHTML = "--";
  temperature.innerHTML = "--";
  highLow.innerHTML = "-- / --";
  condition.innerHTML = "--";
  detail.innerHTML = "";

  input.value = "";

  weatherIcon.style.display = "none";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    userInput
  )}&appid=${weatherApi}&units=metric
`)
    .then((res) => res.json())
    .then((data) => {
      setTimeout(() => {
        if (data.cod === "404") {
          cityName.innerHTML = "City not Found";
        } else {
          cityName.innerText = data.name;
          temperature.innerText = data.main.temp + "°C";
          highLow.innerText =
            data.main.temp_min + "°C / " + data.main.temp_max + "°C";
          condition.innerText =
            data.weather[0].description.charAt(0).toUpperCase() +
            data.weather[0].description.slice(1);

          weatherIcon.style.display = "block";
          weatherIcon.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

          let today = new Date();
          let options = { year: "numeric", month: "long", day: "numeric" };
          date.innerText = today.toLocaleDateString(undefined, options);

          detail.innerHTML = "";

          let feelsLike = document.createElement("p");
          feelsLike.innerHTML = "Feels like: " + data.main.feels_like + "°C";

          let humidity = document.createElement("p");
          humidity.innerHTML = "Humidity: " + data.main.humidity + "%";

          let wind = document.createElement("p");
          wind.innerHTML = "Wind: " + data.wind.speed + " m/s";

          detail.appendChild(feelsLike);
          detail.appendChild(humidity);
          detail.appendChild(wind);
        }
      }, 2000);
    })
    .catch((err) => {
      cityName.innerHTML = "Network Error";
      console.log(err);
    });
});
