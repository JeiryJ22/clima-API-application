const container = document.querySelector(".container");
const resultado = document.querySelector("#resultado");
const formulario = document.querySelector("#formulario");

window.addEventListener("load", () => {
    formulario.addEventListener("submit", searchWeather);
})


function searchWeather(e) {
    e.preventDefault();
    const pais = document.querySelector("#pais").value;
    const ciudad = document.querySelector("#ciudad").value;

    if (ciudad === "" || pais === "") {
        showAlert("Los campos no pueden ir vacíos");
        return;
    }
    apiConsult(ciudad, pais);
}

function showAlert(message) {
    const alertSelector = document.querySelector(".alert");
    if (!alertSelector) {
        const alert = document.createElement("div");
        alert.classList.add("alert", "text-center", "text-white", "rounder", "mx-auto", "mt-2", "text-uppercase", "fw-bold");
        alert.style.background = "red";
        alert.style.fontSize = "15px";
        alert.style.maxWidth = "515px";
        alert.innerHTML = `
        <strong>Error!</strong>
        <span>${message}</span>
    `;
        container.appendChild(alert);

        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

async function apiConsult(ciudad, pais) {
    const key = "e6540d3be94b183fd057683fa592c97a";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${key}`;

    try {
        showSpinner();

        const response = await fetch(url);
        const result = await response.json();
        cleanHtml();
        if (result.cod === "404") {
            showAlert("Debe agregar ciudades existentes");
            return;
        }
        showApiData(result);
    } catch (error) {
        showAlert("Error al conectar con la Api");
    }
}

function showApiData(data) {
    const { name, main: { temp, temp_max, temp_min, humidity } } = data;

    const centigrados = kelvinToCentigrados(temp);//Conversion de Kelvin a centrigrados
    const max = kelvinToCentigrados(temp_max);
    const min = kelvinToCentigrados(temp_min);

    const cityName = document.createElement("p");
    cityName.classList.add("text-center", "text-white",);
    cityName.innerHTML = `<strong class="city-name text-uppercase">${name}</strong>`;

    const dataInfo = document.createElement("p");
    dataInfo.classList.add("text-center", "text-white");
    dataInfo.innerHTML = `<strong class="grade">${centigrados} &#8451</strong>`;

    const maxTemp = document.createElement("p");
    maxTemp.classList.add("text-center", "text-white");
    maxTemp.innerHTML = `<strong>Temperatura máxima: ${max} &#8451</strong>`;

    const minTemp = document.createElement("p");
    minTemp.classList.add("text-center", "text-white", "mt-2",);
    minTemp.innerHTML = `<strong>Temperatura míxima: ${min} &#8451</strong>`;

    const humidityConv = document.createElement("p");
    humidityConv.classList.add("text-center", "text-white");
    humidityConv.innerHTML = `<strong>Humedad: ${humidity} &#8451</strong>`;

    const divResult = document.createElement("div");
    divResult.classList.add("text-center", "text-white");

    divResult.appendChild(cityName);
    divResult.appendChild(dataInfo);
    divResult.appendChild(maxTemp);
    divResult.appendChild(minTemp);
    divResult.appendChild(humidityConv);

    resultado.appendChild(divResult);
}

const kelvinToCentigrados = (grades) => parseInt(grades - 273.15);

function cleanHtml() {
    while (resultado.firstChild) {
        resultado.removeChild(resultado.firstChild)
    }
}

function showSpinner() {
    cleanHtml();
    const spnr = document.createElement("div");
    spnr.classList.add("spinner");
    spnr.innerHTML = `
        <div class="bounce1"></div>
        <div class="bounce2"></div>
        <div class="bounce3"></div>
    `;
    resultado.appendChild(spnr);
}

