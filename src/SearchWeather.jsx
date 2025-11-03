import React, { useEffect,useState } from 'react'
const Searchweather=()=>{
    let [weather,setWeather]=useState({});
    let [change,setChange]=useState("")
    let api={
        key:"177f5570ccf79d1b4c58040eecd8e3a8",
        url:"https://api.openweathermap.org/data/2.5/weather",
    };
    function getWeather(){
    fetch(`${api.url}?q=${change}&appid=${api.key}&units=metric`)

        .then(res=>res.json())
        .then(data=>setWeather(data));
    }
    
    
    return(
        <div>
            <input type="text" placeholder="search weather" onChange={e=>setChange(e.target.value)}/>
            <button onClick={getWeather}>Search weather</button>
             
             {/* {weather.main |=undefined ? (
                <>
                <p>{weather.name}</p>
                <p>{weather.main.temp} <sup>o</sup> C</p>
                </>
             )
               : <span>loading!!!!!</span>} */}

               {weather?.main ? (
                <>
                <p>{weather.name}</p>
                <p>{weather.main.temp} <sup>°</sup>C</p>
                </>
                ) : (
                <span>Loading!!!!!</span>
                )}

        </div>
    );
}
export default Searchweather



