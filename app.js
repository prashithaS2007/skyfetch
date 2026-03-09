const apiKey = "YOUR_API_KEY";

function getWeather(city){

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)

.then(function(response){

console.log(response.data);

displayWeather(response.data);

})

.catch(function(error){

console.log("Error fetching weather");

});

}

function displayWeather(data){

const container = document.getElementById("weather-container");

const city = data.name;

const temp = data.main.temp;

const description = data.weather[0].description;

const icon = data.weather[0].icon;

container.innerHTML = `
<h2>${city}</h2>
<p>Temperature: ${temp} °C</p>
<p>${description}</p>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png">
`;

}