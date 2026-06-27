import {useEffect,useState} from 'react';
import "./WeatherApp.css";
import sunny from "./assets/sunny.png";
import cloudy from "./assets/cloudy.png";
import rainy from "./assets/rainy.png";
import snowy from "./assets/snowy.png";
import clear from "./assets/clear.png";
import storm from "./assets/storm.png";
import fog from "./assets/fog.png";
import windy from "./assets/windy.png";
import defaultweather from "./assets/default.png";
function WeatherApp(){
    const [date,setdate]=useState(new Date().getDate());
    const [month,setmonth]=useState(new Date().getMonth()+1);
    const [year,setyear]=useState(new Date().getFullYear());
    const [day,setday]=useState(new Date().getDay());
    const [place,setplace]=useState("Jaipur");
    const [inpplace,setinpplace]=useState("Jaipur");
    const [alldata,setalldata]=useState(null);
    
    
    useEffect(()=>{
        fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}/${year}-${month.toString().padStart(2,'0')}-${date.toString().padStart(2,'0')}?key=KLMTKD7328LLLKXPAAAFMUTNH`)
        .then(response =>{
            if(!response.ok) 
                throw new Error(`HTTP Error: ${response.status}`)
            return response.json();
        })
        .then(data => {
            setalldata(data);
        })
        .catch(err =>{
            console.error(`Error: ${err.message}`);
        });
    },[place]);

    function typecity(e){
        const cityName=e.target.value;
        setinpplace(cityName);
    }
    function searchcity(){
        setplace(inpplace);
    }
    if (!alldata || !alldata.days) {
        return <div className='maincontent'><h1>Loading weather data...</h1></div>;
    }
    function getWeatherImage(condition) {
        const weather = condition.toLowerCase();

        if (weather.includes("rain")) return rainy;
        if (weather.includes("snow")) return snowy;
        if (weather.includes("cloud")) return cloudy;
        if (weather.includes("clear")) return clear;
        if (weather.includes("sun")) return sunny;
        if (weather.includes("storm") || weather.includes("thunder")) return storm;
        if (
            weather.includes("fog") ||
            weather.includes("mist") ||
            weather.includes("haze")
        ) return fog;
        if (weather.includes("wind")) return windy;

        return defaultweather;
    }
    return(
        <div className='maincontent'>
            <div className='topportion'>
                <input id='searchcity' type='text' value={ inpplace.charAt(0).toUpperCase() + inpplace.slice(1)} onChange={typecity}></input>
                <button id='mysearchbutton' onClick={searchcity}>🔍</button>
            </div>
            <div className='middleportion'>
                <img
                    src={getWeatherImage(alldata.days[0].conditions)}
                    className='imageweather'
                    alt="Weather"
                />
                <h1>{
                ((parseFloat(alldata.days[0].temp) - 32)*5/9).toFixed(1)
                }&#176;C</h1>
                <h2>{place}</h2>
            </div>
            <div className='lowerportion'>
                <span>  {alldata.days[0].conditions}   </span>
                <span>    Humidity: {alldata.days[0].humidity}   </span>
                <span>  Windspeed: {alldata.days[0].windspeed}   </span>
            </div>
        </div>
    );
}
export default WeatherApp