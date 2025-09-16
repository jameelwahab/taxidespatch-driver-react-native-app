import { NavigationContainer } from '@react-navigation/native';
import AppStack from './src/navigations';
import { ErrorToast, SuccessToast } from 'react-native-toast-message';
import { colors, fonts } from './src/utils';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { Provider } from 'react-redux';
import { store } from './src/redux';
import { stopBackgroundLocationTracking } from './src/functions/watchPosition';
import { useEffect } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { storage } from './src/functions/mmkv';
import { UPDATE_FCM_TOKEN } from './src/DAL/notificationList';
import { getMessaging } from '@react-native-firebase/messaging';
import { getApp } from '@react-native-firebase/app';
import { Text, TextInput } from 'react-native';
const messaging = getMessaging(getApp());

const toastConfig = {
  success: props => (
    <SuccessToast {...props} text1NumberOfLines={2} text2NumberOfLines={2} />
  ),
  error: props => (
    <ErrorToast {...props} text1NumberOfLines={2} text2NumberOfLines={2} />
  ),
  custom: props => (
    <SuccessToast
      {...props}
      text1NumberOfLines={2}
      text2NumberOfLines={2}
      style={{ backgroundColor: props.props.bgColor, borderLeftWidth: 0 }}
      text1Style={{ color: colors.white, fontFamily: fonts.bold, fontSize: 16 }}
      text2Style={{ color: colors.white, fontFamily: fonts.bold }}
    />
  ),
};

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

const App = () => {
  const updateFcmToken = async () => {
    const fcmToken = await messaging.getToken();
    const token = storage.getString('token');
    const oldFcm = storage.getString('fcm');
    console.log(`New FCM toekn ${fcmToken} old FCM token ${oldFcm}`);
    if (fcmToken !== oldFcm && !!token) {
      console.log('FCM Token refresh-----');
      storage.set('fcm', fcmToken);
      await UPDATE_FCM_TOKEN({
        data: {
          new_fcm_token: fcmToken,
          token: token,
        },
      });
    }
  };
  useEffect(() => {
    updateFcmToken();
    dayjs.extend(customParseFormat);
    return () => {
      stopBackgroundLocationTracking();
    };
  }, []);

  return (
    <KeyboardProvider>
      <NavigationContainer>
        <Provider store={store}>
          <AppStack />
          <Toast config={toastConfig} />
        </Provider>
      </NavigationContainer>
    </KeyboardProvider>
  );
};

export default App;
