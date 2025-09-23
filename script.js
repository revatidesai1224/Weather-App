let input = document.querySelector("input");
let btn = document.querySelector("button");
let cityName = document.querySelector(".city");

let temparature = document.querySelector(".temp");
let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");
let img = document.querySelector(".img");


const url = 'https://weatherapi-com.p.rapidapi.com/current.json?q=';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '7e982f89a3msh6a3ae67610565fbp19d5a0jsnf29f664ffac6',
        'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
    }
};

async function weather(cityName) {
    try {
        const response = await fetch(url + `${cityName}`, options);
        const result = await response.json();

        temparature.innerText = result.current.temp_c + " °C";
        humidity.innerText = result.current.humidity + " %";
        wind.innerText = result.current.wind_kph + " km/h";

        if (result.current.condition.text == "Clear") {
            img.src = "clear.png";
        }
        else if (result.current.condition.text == "Mist") {
            img.src = "mist.png";
        }
        else if (result.current.condition.text == "Sunny") {
            img.src = "clouds.png";
        }
        else if (result.current.condition.text == "rain") {
            img.src = "rain.png";
        }
        else if (result.current.condition.text == "Partly Cloudy") {
            img.src = "snow.png";
        }
        else {
            img.src = "clear.png";
        }

        // console.log(result);

    } catch (error) {
        alert(error);
    }
}

btn.addEventListener("click", () => {
    if (input.value === "") {
        alert("Enter City Name !");
    }
    else {
        cityName.innerText = input.value.toUpperCase();
        weather(input.value);
    }

    input.value = "";
})
