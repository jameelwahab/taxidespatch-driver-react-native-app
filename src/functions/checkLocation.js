import {Alert, Linking, PermissionsAndroid, Platform} from 'react-native';
import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';
import {showErrorToast} from './showToast';
import Geolocation from '@react-native-community/geolocation';

function checkLocationEnabled() {
  return new Promise(resolve => {
    Geolocation.getCurrentPosition(
      position => {
        // Success means location is enabled
        resolve(true);
      },
      error => {
        if (error.code === error.PERMISSION_DENIED) {
          resolve(false);
        } else {
          // Other errors might still mean location is enabled
          resolve(true);
        }
      },
      {enableHighAccuracy: true, timeout: 2000, maximumAge: 0},
    );
  });
}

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
      let isiOSPermmissionEnabled = await checkLocationEnabled();
      if (!isiOSPermmissionEnabled) {
        return new Promise((resolve, reject) => {
          console.log('ios 1.2');
          console.log(Geolocation, 'Geolocation');
          Geolocation.requestAuthorization(
            () => {
              console.log('ios 2');
              console.log('iOS Geolocation Authorization Status:', true);
              resolve(true); // Resolve the promise with the status
            },
            error => {
              console.log('ios 3');
              console.error('iOS Geolocation Authorization Error:', error);
              showErrorToast({
                body: error?.message,
                title: 'Location is not enabled',
              });
              reject(false); // Reject the promise with the error
            },
          );
          console.log('ios 4');
        });
      } else {
        return true;
      }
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
