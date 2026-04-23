let cityInput = document.querySelector("#cityInput");
let searchBtn = document.querySelector("#searchBtn");
let weather = document.getElementById("weather");

function getWeatherByCity(city) {
  fetch(
    "https://api.weatherapi.com/v1/current.json?key=1fbac5c2ec1f4514ba2134031251411&q=" +
      city +
      "&aqi=no"
  )
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);

      let cityName = data.location.name;
      let tempC = data.current.temp_c;

      weather.innerText = "Город: " + cityName + ", " + tempC + " C";
    })
    .catch(function (error) {
      console.log(error);
    });
}
searchBtn.addEventListener("click", function () {
  let city = cityInput.value;

  if (city === "") {
    return;
  }
  getWeatherByCity(city);
});
