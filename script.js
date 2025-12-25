const apikey = "0f451a56491568e7ed6f6bc538bbdd61";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";


const searchbox = document.querySelector(".search input");
const searchbutton = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");

searchbox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getweather(searchbox.value);
    }

});

async function getweather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    
    
    if(response.status == 404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }else{

    const data = await response.json();
   
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

if (data.weather[0].main == "Clouds"){
weathericon.src="clouds.png";
} else if (data.weather[0].main == "Clear"){
    weathericon.src="clear.png";
} else if (data.weather[0].main == "Rain"){
    weathericon.src="rain.png";
} else if (data.weather[0].main == "Drizzle"){
    weathericon.src= "drizzle.png";
} else if (data.weather[0].main == "Mist"){
    weathericon.src="mist.png";
} else if (data.weather[0].main == "Snow"){
    weathericon.src="snow.png";
} 

document.querySelector(".weather").style.display="block";
      document.querySelector(".error").style.display="none";
    }
}

searchbutton.addEventListener("click",()=>{
getweather(searchbox.value);
});


