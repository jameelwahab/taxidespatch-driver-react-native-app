import { PermissionsAndroid, Platform } from "react-native";
import { isLocationEnabled, promptForEnableLocationIfNeeded } from 'react-native-android-location-enabler';
import { showErrorToast } from "./showToast";

export default async function checkLocation() {

	try {
		if (Platform.OS === 'android') {
			const granted = await PermissionsAndroid.request(
				PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
			);
			if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
				showErrorToast({ body: "Please give the application the location permission", title: "Allow Location Permission" })
				return false
			} else if (granted === PermissionsAndroid.RESULTS.GRANTED) {
				const isEnabled = await isLocationEnabled();
				if (!isEnabled) {
					const res = await promptForEnableLocationIfNeeded();
					return !!res
				}
				return true
			}
		}
	}
	catch (e) {
		showErrorToast({ body: "Please enable location from the mobile settings", title: "Location is not enabled" })
		return false
	}

}
