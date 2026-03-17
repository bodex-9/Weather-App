const apikey = "7aa13cf7276fd7538ff488b2cfeb7b0d";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
searchbox = document.querySelector('.srch');
searchbtn = document.querySelector('.btn');
weathericon = document.querySelector('.rain');
async function checkweather(city)
{
    const response = await fetch(apiurl+ city + `&appid=${apikey}`);

    if (response.status == 404)
    {
        document.querySelector('.error').style.display = 'block';
        document.querySelector('.weather').style.display = 'none';
        document.querySelector('.detials').style.display = 'none';
    }

    else
    {
            var data = await response.json();
            console.log(data);

            document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + '°c';
            document.querySelector('.city').innerHTML = data.name;
            document.querySelector('.prc').innerHTML = data.main.humidity + ' %';
            document.querySelector('.speed').innerHTML = data.wind.speed + ' km/h';



if (data.weather[0].main == 'Clouds') {
    weathericon.src = "imgs/clouds.png";
} 
else if (data.weather[0].main == 'Clear') {
    weathericon.src = "imgs/clear.png";
}
else if (data.weather[0].main == 'Rain') {
    weathericon.src = "imgs/rain.png";
}
else if (data.weather[0].main == 'Mist') {
    weathericon.src = "imgs/mist.png";
}
else if (data.weather[0].main == 'Haze') {
    weathericon.src = "imgs/haze.png";
}
else if (data.weather[0].main == 'Snow') {
    weathericon.src = "imgs/snow.png";
}

            document.querySelector('.error').style.display = 'none';
            document.querySelector('.weather').style.display = 'block';
            document.querySelector('.detials').style.display = 'flex';
        
    }
}
    searchbtn.addEventListener('click',() =>
    {
    checkweather(searchbox.value);
    })
