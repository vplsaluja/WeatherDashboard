import axios from "axios";

const API_KEY = "fb341d0c1bb88ed3f8477849fc437f20";

export async function fetchWeather(lat: number, long: number) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}&units=metric`
    console.log('making api call=' + url);
    const res = await axios.get(
        url
    );
    console.log('response=' + res);

    return res.data;
}