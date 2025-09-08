import axios from "axios";

const API_KEY = "API_KEY_TO_PUT_HERE";

export async function fetchWeather(lat: number, long: number) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}&units=metric`
    console.log('making api call=' + url);
    const res = await axios.get(
        url
    );
    console.log('response=' + res);

    return res.data;
}