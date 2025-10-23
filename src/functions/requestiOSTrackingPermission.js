import {Platform, Alert, Linking} from 'react-native';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

export const requestiOSTrackingPermission = async () => {
  console.log('requestiOSTrackingPermission______');
  try {
    let result;

    result = await check(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);
    console.log('ATT Permission Check Result:', result);

    switch (result) {
      case RESULTS.UNAVAILABLE:
        console.warn(
          'App Tracking Transparency is not available on this device or iOS version.',
        );
        return false;

      case RESULTS.DENIED:
      case RESULTS.NOT_DETERMINED:
        result = await request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);
        console.log('ATT Permission Request Result:', result);

        if (result === RESULTS.GRANTED) {
          console.log('ATT Permission Granted.');
          return true;
        } else {
          console.log('ATT Permission Denied after request.');
          return false;
        }

      case RESULTS.GRANTED:
        console.log('ATT Permission Already Granted.');
        return true;

      case RESULTS.BLOCKED:
        console.log('ATT Permission Blocked. Directing user to settings.');
        Alert.alert(
          'Tracking Permission Required',
          'To provide a personalized experience, please enable "Allow Apps to Request to Track" in your device settings.',
          [
            {
              text: 'Cancel',
              style: 'cancel',
              onPress: () => {
                console.log('User cancelled opening settings.');
              },
            },
            {
              text: 'Open Settings',
              onPress: () => {
                openSettings().catch(() =>
                  console.warn('Failed to open settings.'),
                );
              },
            },
          ],
        );
        return false;

      case RESULTS.LIMITED:
        console.log('ATT Permission Limited. Treating as granted for now.');
        return true;

      default:
        console.warn('Unknown ATT permission result:', result);
        return false;
    }
  } catch (error) {
    console.error('Error requesting ATT permission:', error);
    return false;
  }
};
