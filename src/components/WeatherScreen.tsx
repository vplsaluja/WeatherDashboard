import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { requestLocationPermission } from "../utils/requestLocation";
import Geolocation from 'react-native-geolocation-service';
import { getSavedWeather } from "../storage/weatherStorage";
import SkeletonLoader from "./SkeletonLoader";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

export default function WeatherScreen() {
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            const granted = await requestLocationPermission();
            if (granted) {
                Geolocation.getCurrentPosition(
                    async (pos) => {
                        const { latitude, longitude } = pos.coords;
                        const data = await getSavedWeather(latitude, longitude);
                        setWeather(data);
                        setLoading(false);
                    },
                    (err) => console.log(err),
                    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
                );
            }
        })();
    }, []);

    if (loading) {
        return (<View style={styles.center}>
            <SkeletonPlaceholder borderRadius={8}>
                <SkeletonPlaceholder.Item alignItems="center">
                    <SkeletonPlaceholder.Item width={120} height={60} marginBottom={20} />
                    <SkeletonPlaceholder.Item width={180} height={20} marginBottom={10} />
                    <SkeletonPlaceholder.Item width={140} height={20} />
                </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
        </View>);
    }

    return (
        <View style={styles.center}>
            <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
            <Text>{weather.weather[0].description}</Text>
            <Text>Humidity: {weather.main.humidity}%</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    temp: { fontSize: 48, fontWeight: "bold" },
});
