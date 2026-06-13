// 1. Select UI Elements
let inpu = document.querySelector("#cityname");
let btnnnn = document.querySelector("#btnn");
let cityDisplay = document.querySelector(".citynamee");
let background = document.querySelector(".main");
let moodbtn = document.querySelector(".bttnnnn");
const btn = document.querySelector('.bttnnnn');
let feelslikeEle = document.querySelector("#feelslike-val");
let tempEle = document.querySelector("#temp-val");
let humidEle = document.querySelector("#humidity-val");
let windval = document.querySelector("#wind-dir-val");
// API Key
let link = "b9c8108024a54d5bb0e95438260205";
let divbtn = document.querySelector(".daynight");
let showwhumid = document.querySelector(".showhumid");
let showwuv = document.querySelector(".showuv");
let c=1;


btnnnn.addEventListener("click", async (e) => {
    e.preventDefault(); 
    btnnnn.disabled=true;
    let cityName = inpu.value.trim();
    if (!cityName) {
        btnnnn.disabled=false; // Re-enable if empty
        return;
    }

    let url = `https://api.weatherapi.com/v1/current.json?key=${link}&q=${cityName}`;

    try {
        let response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("City not found");
        }

        let data = await response.json();
        console.log(data);
        let currentTemp = data.current.temp_c;
        let currentFeels = data.current.feelslike_c;
        let currentHumid = data.current.humidity;
        let winddval= data.current.wind_dir;
        let weatherStatus = data.current.condition.text;
        let uvvalue = data.current.uv;
        let logicCondition = weatherStatus.toLowerCase();

        // 3. Update Background Image
        if (logicCondition.includes("sunny") || logicCondition.includes("clear")) {
            background.style.backgroundImage = "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500')";
            btnnnn.disabled=false;
        } else if (logicCondition.includes("cloudy") || logicCondition.includes("mist") || logicCondition.includes("overcast")) {
            background.style.backgroundImage = "url('https://images.unsplash.com/photo-1483977399921-6cf381a89393?auto=format&fit=crop&w=1500')";
            btnnnn.disabled=false;
        } else if (logicCondition.includes("rain") || logicCondition.includes("drizzle")) {
            background.style.backgroundImage = "url('https://t3.ftcdn.net/jpg/01/02/03/84/360_F_102038486_N9UHQU7e1vlmQtTFD7ZMztfqvYi4JYIW.jpg')";
            btnnnn.disabled=false;
        } else {
            background.style.backgroundImage = "none";
            btnnnn.disabled=false;
        }

        // 4. Update the UI Text
        feelslikeEle.innerText = `${currentFeels}°C`;
        tempEle.innerText = `${currentTemp}°C`;
        humidEle.innerText = `${currentHumid}`;
        windval.innerText = `${winddval}`;
        showwhumid.innerText = `${currentHumid}`
        showwuv.innerText = `${uvvalue}`
        
        cityDisplay.innerText = `${cityName.toUpperCase()}: ${weatherStatus}`;  
    } catch (error) {
        console.error("Fetch Error:", error);
        cityDisplay.innerText = "INVALID CITY NAME";
        feelslikeEle.innerText = "--";
        tempEle.innerText = "--";
        background.style.backgroundImage = "none";
        btnnnn.disabled=false; // Re-enable so user can try again
    }
});

moodbtn.addEventListener("click",()=>{
    // Toggle the dark-mode class on the body
    document.body.classList.toggle("dark-mode");

    if(c%2!=0){
        btn.classList.add('active');
        c+=1;
        btn.classList.remove('back');
        moodbtn.classList.add('divbtn');
        divbtn.classList.add('divvvv');
    }
    else{
        btn.classList.remove('active');
        btn.classList.add('back');
        c+=1;
        moodbtn.classList.remove('divbtn');
        divbtn.classList.remove('divvvv');
    }
});