const APIKEYS = "5bf3d471209427a596c841ebc2495263";
function loadData(){
    const city = cityName.value;
    if(city == ""){
        errorMsg.innerHTML = "Enter your Current Location";
        cityName.focus();
        return;
        
    }
     const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;

    fetch(URL)
        //Get Promise
        .then((response)=>{
                if(!response.ok) 
                    throw new Error(response.statusText);
                return response.json();
            }) 
        //Handles response data
        .then((data)=>{
            const {temp, humidity} = data.main;
            const icon = data.weather[0].icon;
            weatherDetails.innerHTML = <img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="" />;
        }) 
        //Handle error
        .catch((error)=>{
            errorMsg.innerHTML = error;
        }); 
}