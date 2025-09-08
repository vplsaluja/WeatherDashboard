import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchWeather } from "../api/FetchWeather";

export async function getSavedWeather(lat: number, long: number) {
    const key = `weather_${lat}_${long}`;
    const savedData = await AsyncStorage.getItem(key);
    const VALIDITY_DURATION = 15 * 60 * 1000;

    if (savedData) {
        console.log('has saved data')
        const { data, timestamp } = JSON.parse(savedData);
        const now = Date.now();
        if (now - timestamp < VALIDITY_DURATION) {
            return data;
        }
    }
    
    console.log('before saving fresh data')
    const fresh = await fetchWeather(lat, long);
    await AsyncStorage.setItem(key, JSON.stringify({ data: fresh, timestamp: Date.now() }));
    return fresh;
}
