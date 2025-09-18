"use strict";

const search = document.querySelector("#search").value;
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

async function getData(city = "madaba") {
  const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=a9bb21e51698423f89e133802251609&q=${city}&days=7`);
  const finalRes = await res.json();
  diData(finalRes);
  return finalRes;
}

getData();

function setDate(finalRes) {
  const datesFromApi = [
    finalRes.forecast.forecastday[0].date,
    finalRes.forecast.forecastday[1].date,
    finalRes.forecast.forecastday[2].date,
    finalRes.forecast.forecastday[3].date
  ];
  return datesFromApi;
}

function diData(finalRes) {
  console.log(finalRes);
  
  document.getElementById("name").innerHTML = finalRes.location.name + ",";
  document.getElementById("location").innerHTML = finalRes.location.country;
  document.getElementById("temperature").innerHTML = finalRes.current.temp_c + "°C";
  document.getElementById("rain").innerHTML = finalRes.current.humidity + "%";
  document.getElementById("wind").innerHTML = finalRes.forecast.forecastday[0].day.maxwind_kph + "Km/h";
  document.getElementById("windDir").innerHTML = getWindDir(finalRes.current.wind_degree);

  const datesFromApi = setDate(finalRes);
  for (let i = 0; i < datesFromApi.length; i++) {
    const date = new Date(datesFromApi[i]);
    const day = date.getDate();
    const dayText = days[date.getDay()];
    const month = months[date.getMonth()];
    const formattedDate = `${month} ${day}, ${dayText}`;
    document.getElementById(`date${i}`).innerHTML = formattedDate;
  }

  for (let i = 0; i < 4; i++) {
    document.getElementById(`conditionIcon${i}`).src = finalRes.forecast.forecastday[i].day.condition.icon;
    document.getElementById(`conditionText${i}`).innerHTML = finalRes.forecast.forecastday[i].day.condition.text;
  }

  for (let i = 1; i < 4; i++) {
    document.getElementById(`max${i}`).innerHTML = finalRes.forecast.forecastday[i].day.maxtemp_c + "/";
    document.getElementById(`min${i}`).innerHTML = finalRes.forecast.forecastday[i].day.mintemp_c + "°C";
  }
}

function getWindDir(degrees) {
  const directions = [
    "North",
    "North East",
    "East",
    "South East",
    "South",
    "South West",
    "West",
    "North West"
  ];
  const index = Math.round(((degrees % 360) / 45)) % 8;
  return directions[index];
}

document.getElementById("search").addEventListener("input", function () {
  const city = document.querySelector("#search").value.trim();
  if (city) {
    getData(city);
  }
});