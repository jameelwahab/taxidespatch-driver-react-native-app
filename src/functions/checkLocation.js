import {Alert, Linking, PermissionsAndroid, Platform} from 'react-native';
import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';
import {showErrorToast} from './showToast';
import Geolocation from '@react-native-community/geolocation';

export default async function checkLocation() {
  try {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      // const granted = await PermissionsAndroid.requestMultiple([
      //   PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      //   PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
      // ]);
      if (granted == PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        Alert.alert(
          'Allow Location Permission',
          'Please enable location from the mobile settings',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'Open Settings',
              onPress: () => Linking.openSettings(),
            },
          ],
        );
        return false;
      } else if (granted == PermissionsAndroid.RESULTS.DENIED) {
        showErrorToast({
          body: 'Allow location permission from the app settings',
          title: 'Location is not enabled',
        });
        return false;
      } else if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        const isEnabled = await isLocationEnabled();
        if (!isEnabled) {
          const res = await promptForEnableLocationIfNeeded();
          return !!res;
        }
        return true;
      }
    } else {
      return new Promise((resolve, reject) => {
        Geolocation.requestAuthorization(
          () => {
            console.log('iOS Geolocation Authorization Status:', true);
            resolve(true); // Resolve the promise with the status
          },
          error => {
            console.error('iOS Geolocation Authorization Error:', error);
            showErrorToast({
              body: error?.message,
              title: 'Location is not enabled',
            });
            reject(false); // Reject the promise with the error
          },
        );
      });
    }
  } catch (e) {
    console.log(e);
    showErrorToast({
      body: 'Allow location permission from the app settings',
      title: 'Location is not enabled',
    });
    return false;
  }
}
