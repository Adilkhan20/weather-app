const inputbox = document.querySelector(".inputbox input");
const inputbtn = document.querySelector(".inputbox button");

async function checkweather(city) {
  let appid = city;
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${appid}&appid=d379c92e66cc72ce3791a4585f7f42db&units=metric`
  );
  var data = await response.json();

  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  inputbox.value = "";
  if(response.status==404){
    document.querySelector(" h1").style.display="block";

  }
  if (data.weather[0].main == "Clear") {
    document.querySelector(".imagescondition").src = `images/clear.png`;
  } else if (data.weather[0].main == "Drizzle") {
    document.querySelector(".imagescondition").src = `images/drizzle.png`;
  } else if (data.weather[0].main == "Clouds") {
    document.querySelector(".imagescondition").src = `images/clouds.png`;
  } else if (data.weather[0].main == "Mist") {
    document.querySelector(".imagescondition").src = `images/mist.png`;
  } else if (data.weather[0].main == "Rain") {
    document.querySelector(".imagescondition").src = `images/rain.png`;
  } else if (data.weather[0].main == "Snow") {
    document.querySelector(".imagescondition").src = `images/snow.png`;
  } else if (data.weather[0].main == "Wind") {
    document.querySelector(".imagescondition").src = `images/wind.png`;
  }
}
inputbtn.addEventListener("click", () => {
  checkweather(inputbox.value);
});
