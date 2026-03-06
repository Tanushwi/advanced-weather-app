const apiKey="a75e9a85cd400d7b2b0c6522b10ab07c"

async function getWeather(){

const city=document.getElementById("cityInput").value.trim()

if(city==="") return

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

const response=await fetch(url)

const data=await response.json()

if(data.cod!=200){

alert("City not found")

return

}

updateWeather(data)

getForecast(city)

}

function updateWeather(data){

document.getElementById("city").innerText=data.name

document.getElementById("temp").innerText=Math.round(data.main.temp)+"°C"

document.getElementById("description").innerText=data.weather[0].description

document.getElementById("humidity").innerText=data.main.humidity

document.getElementById("wind").innerText=data.wind.speed

const icon=data.weather[0].icon

document.getElementById("icon").src=`https://openweathermap.org/img/wn/${icon}@2x.png`

setTheme(data.weather[0].main)

}

function setTheme(weather){

const body=document.body

body.classList.remove("rain","sun")

const hour=new Date().getHours()

if(hour>=6 && hour<18){

body.classList.add("day")

}else{

body.classList.add("night")

}

if(weather==="Rain"){

body.classList.add("rain")

}

if(weather==="Clear"){

body.classList.add("sun")

}

}

async function getForecast(city){

const url=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`

const response=await fetch(url)

const data=await response.json()

const forecast=document.getElementById("forecast")

forecast.innerHTML=""

for(let i=0;i<5;i++){

const item=data.list[i*8]

const date=new Date(item.dt_txt)

const day=date.toLocaleDateString("en-US",{weekday:"short"})

const temp=Math.round(item.main.temp)

forecast.innerHTML+=`

<div class="day-box">

<p>${day}</p>

<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<p>${temp}°C</p>

</div>

`

}

}

/* Auto location weather */

navigator.geolocation.getCurrentPosition(async position=>{

const lat=position.coords.latitude
const lon=position.coords.longitude

const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`

const response=await fetch(url)

const data=await response.json()

updateWeather(data)

getForecast(data.name)

})