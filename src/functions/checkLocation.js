import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';
import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';
import { showErrorToast } from './showToast';
import Geolocation from 'react-native-geolocation-service';
import debounce from './debounce';
import { showAlertAsync } from './showAsyncAlert';
import { requestiOSTrackingPermission } from './requestiOSTrackingPermission';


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
      { enableHighAccuracy: true, timeout: 2000, maximumAge: 0 },
    );
  });
}

export default async function checkLocation() {
  try {
    if (Platform.OS === 'android') {

      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );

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
        else {
          if (Platform.Version >= 29) {

            const backgroundRequestResult = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
              {
                title: 'Always On Location for Cabi',
                message: 'Select "Allow all the time" to enable location updates in the background',
                buttonNeutral: 'Not Now',
                buttonNegative: 'No Thanks',
                buttonPositive: 'Grant Access',
              }
            );
            console.log(backgroundRequestResult, "backgroundRequestResult")

            if (backgroundRequestResult == PermissionsAndroid.RESULTS.GRANTED) {
              return true;
            } else {
              Alert.alert(
                'Location Permission Required',
                'Select "Allow all the time" to enable location updates in the background',
                [{
                  text: 'Open Settings',
                  onPress: () => Linking.openSettings(),
                }])
              return false
            }
          } else {
            return true;
          }
        }
      }
    } else {
      let isTrackingEnabledbyUser = await requestiOSTrackingPermission();
      if (isTrackingEnabledbyUser) {
        const status = await Geolocation.requestAuthorization("always");
        switch (status) {
          case 'granted':
            return true;

          case 'denied':
            debounce(() => {
              Alert.alert(
                'Permission Denied',
                'Location permission is denied. Open settings to allow access?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Open Settings',
                    onPress: () => Linking.openURL('app-settings:')
                  }
                ]
              );
            }, 500)
            return false;

          case 'disabled':
            showErrorToast({
              body: 'Location services are disabled. Please enable them in settings.',
              title: 'Location Disabled',
            });
            return false;

          case 'restricted':
            showErrorToast({
              body: 'Location permission is restricted and cannot be granted.',
              title: 'Permission Restricted',
            });
            return false;

          default:
            return false;
        }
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
