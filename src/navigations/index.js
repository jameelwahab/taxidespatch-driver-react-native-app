import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {routes} from './routes';
import BottomTabs from './BottomTabs';
import {useEffect, useState} from 'react';
import {hideSplash} from 'react-native-splash-view';
import Login from '../screens/Auth/Login';
import ForgotPass from '../screens/Auth/ForgotPassword';
import OTP from '../screens/Auth/OTP';
import ResetPass from '../screens/Auth/ResetPass';
import EditProfile from '../screens/Account/EditProfile';
import ChangePass from '../screens/Auth/ChangePass';
import WebViewScreen from '../screens/Account/WebView';
import JobDetail from '../screens/Jobs/JobDetail';
import JobStart from '../screens/Jobs/JobStart';
import JobFinish from '../screens/Jobs/JobFinish';
import JobList from '../screens/Jobs/JobList';
import Earnings from '../screens/Account/Earnings';
import EarningFilter from '../screens/Account/EarningFilter';
import InitScreen from '../screens/Init';
import {storage} from '../functions/mmkv';
import {setSettings} from '../redux/reducers/settingSlice';
import {useDispatch} from 'react-redux';
import {INIT_WITHOUT_TOKEN} from '../DAL';
import NotificationList from '../screens/NotificationList/Index';
import {Screen} from 'react-native-screens';
import PassengerBanner from '../screens/Jobs/JobStart/PassengerBanner';
import EditDriverRemarks from '../screens/Jobs/EditDriverRemarks';
import {setUser} from '../redux/reducers/userSlices';
import payoutsHistory from '../screens/Account/Payouts';
import PayoutDetail from '../screens/Account/Payouts/PayoutDetail';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  const dispatch = useDispatch();

  const init = async () => {
    let token = storage.getString('token');

    if (token) {
      let user = storage.getString('user');
      if (user) {
        dispatch(setUser(JSON.parse(user)));
      }
    }

    try {
      let res = await INIT_WITHOUT_TOKEN();
      if (res.code == 200) {
        dispatch(
          setSettings({
            privacyURL: res?.dashboard?.privacy_policy,
            termsURL: res?.dashboard?.terms_and_conditions,
          }),
        );
      }
    } catch (error) {
      console.log('Error in init without token', error);
    }
  };
  useEffect(() => {
    init();
    hideSplash();
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false, orientation: 'portrait'}}
      initialRouteName={
        !!storage.getString('token') ? routes.bottomTab : routes.login
      }>
      <Stack.Screen name={routes.login} component={Login} />
      <Stack.Screen name={routes.forgotPass} component={ForgotPass} />
      <Stack.Screen name={routes.OTP} component={OTP} />
      <Stack.Screen name={routes.resetPassword} component={ResetPass} />
      <Stack.Screen name={routes.changePass} component={ChangePass} />

      <Stack.Screen name={routes.bottomTab} component={BottomTabs} />

      <Stack.Screen name={routes.editProfile} component={EditProfile} />
      <Stack.Screen name={routes.webView} component={WebViewScreen} />
      <Stack.Screen name={routes.earnings} component={Earnings} />
      <Stack.Screen name={routes.earningFilter} component={EarningFilter} />

      <Stack.Screen
        name={routes.jobsDetail}
        component={JobDetail}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name={routes.jobStart}
        component={JobStart}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen name={routes.jobFinish} component={JobFinish} />
      <Stack.Screen
        name={routes.notificationList}
        component={NotificationList}
      />
      <Stack.Screen
        name={routes.passengerBanner}
        component={PassengerBanner}
        options={{
          orientation: 'landscape',
          navigationBarHidden: true,
        }}
      />
      <Stack.Screen
        name={routes.editDriverRemarks}
        component={EditDriverRemarks}
      />
      <Stack.Screen name={routes.payoutsHistory} component={payoutsHistory} />
      <Stack.Screen name={routes.payoutDetail} component={PayoutDetail} />
    </Stack.Navigator>
  );
};

export default AppStack;
