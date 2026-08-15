import {tabletojson} from 'tabletojson';

import "./style.css"

const API_KEY = "36UUSDXT5LRMN6PB3SGSH7V57";
let promise = getListOfTowns();

async function getListOfTowns() {
  const URL = "https://en.wikipedia.org/api/rest_v1/page/html/List_of_cities_and_towns_in_Greece";
  const response = await fetch(URL);

  const html = await response.text();

  let table = tabletojson.convert(html)[0];
  console.log(table);

  table = table.filter((row) => !row.City.includes("1") || row.City.includes("1 *"));
  table = table.filter((row) => !row.City.includes("2") || row.City.includes("2 *"));
  // Remove digits, *, and whitespace
  table = table.map((row) => row.City.replace(/[\d*\s]/g, ""));

  return table;
}


async function getTemperature(location) {
  // https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London?key=36UUSDXT5LRMN6PB3SGSH7V57
  const URL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=${API_KEY}`;
  const response = await fetch(URL);
  const json = await response.json();
  return json.days[0].temp;
}

async function changeLocation(location) {
  const p = document.querySelector("p");
  p.textContent = "Loading...";

  const promise = getTemperature(location);
  promise.then((value) => {
	p.textContent = `The temperature in ${location} is ${value} °C.`;
  });
}

const button = document.querySelector("#change");
button.addEventListener("click", async () => {
  const towns = await promise;
  // Get random town
  const randomTown = towns[Math.floor(Math.random() * towns.length)];
  await changeLocation(randomTown);
});

changeLocation("Athens");
