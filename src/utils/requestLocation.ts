import { PermissionsAndroid, Platform } from 'react-native';

export async function requestLocationPermission() {
    if (Platform.OS === 'android') {
        return await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
    }
    return true;
}