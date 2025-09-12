import {
  View,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import {IMG_URL, colors, fonts, icons} from '../../utils';
import {routes} from '../routes';
import {Description, Regular} from '../../components/Typography';
import Accounts from '../../screens/Account';
import JobList from '../../screens/Jobs/JobList';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../redux/reducers/userSlices';
import FastImage from 'react-native-fast-image';
import PushNotification, {Importance} from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import {getMessaging} from '@react-native-firebase/messaging';
import {getApp} from '@react-native-firebase/app';
import {AndroidSoftInputModes} from 'react-native-keyboard-controller';

const messaging = getMessaging(getApp());
const Tab = createBottomTabNavigator();

const BottomTabs = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {user} = useSelector(selectUser);
  const userRef = useRef(user);

  // keep latest user in a ref for async callbacks
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  // android and ios request permission
  async function requestUserPermission() {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Android Notification permission granted ');
      } else {
        console.log('Android Notification permission denied ');
      }
    } else if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('iOS Authorization status:', authStatus);
      }
    }
  }

  useEffect(() => {
    // android and ios request permission
    setTimeout(() => {
      requestUserPermission();
    }, 500);

    // push notification
    PushNotification.configure({
      onRegister: function (token) {
        console.log('TOKEN:', token);
      },

      // trigger when remort or local notification is received
      onNotification: function (notification) {
        console.log('Notification click------:', notification);

        try {
          const data = notification.data || notification.userInfo;
          const jobId = data?.job_id;

          console.log('Notification data:', data);
          console.log('Job ID:', jobId);

          if (notification.userInteraction == true && jobId) {
            console.log('Navigating to job detail with ID:', jobId);

            setTimeout(() => {
              navigation.navigate(routes.jobsDetail, {jobId});
            }, 100);
          }
        } catch (error) {
          console.error('Error handling notification:', error);
        }

        if (Platform.OS == 'ios') {
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        }
      },

      onAction: function (notification) {
        console.log('ACTION:', notification.action);
        console.log('NOTIFICATION:', notification);
      },

      onRegistrationError: function (err) {
        console.error(err.message, err);
      },

      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      popInitialNotification: false,

      requestPermissions: true,
    });

    // create channel Id
    PushNotification.createChannel(
      {
        channelId: 'channel-id',
        channelName: 'My channel',
        channelDescription: 'A channel to categorise your notifications',
        playSound: false,
        soundName: 'default',
        importance: Importance.HIGH,
        vibrate: true,
      },
      created => console.log(`createChannel returned '${created}'`),
    );

    const unsubscribeOpened = messaging.onNotificationOpenedApp(
      remoteMessage => {
        if (remoteMessage && remoteMessage.data?.job_id) {
          const jobId = remoteMessage.data.job_id;
          console.log('App opened from notification tap:', jobId);
          navigation.navigate(routes.jobsDetail, {jobId});
        } else {
          console.log('Normal app open, no navigation');
        }
      },
    );
    messaging.getInitialNotification().then(remoteMessage => {
      if (remoteMessage && remoteMessage.data?.job_id) {
        console.log(
          'App opened from quit state by tapping notification:',
          remoteMessage.data.job_id,
        );
        navigation.navigate(routes.jobsDetail, {
          jobId: remoteMessage.data.job_id,
        });
      }
    });

    const unsubscribeOnMessage = messaging.onMessage(async remoteMessage => {
      const currentUser = userRef.current;
      if (currentUser) {
        const currentCount = currentUser?.unread_notifications_count || 0;
        dispatch(
          setUser({
            user: {
              ...currentUser,
              unread_notifications_count: currentCount + 1,
            },
          }),
        );
      }

      console.log('📩 Foreground FCM Message:', remoteMessage);
      PushNotification.localNotification({
        channelId: 'channel-id',
        title: remoteMessage.notification?.title,
        message: remoteMessage.notification?.body,
        playSound: true,
        soundName: 'default',
        importance: Importance.HIGH,
        userInfo: remoteMessage.data,
        data: remoteMessage.data,
      });
    });

    return () => {
      unsubscribeOpened();
      unsubscribeOnMessage();
    };
  }, []);

  return (
    <Tab.Navigator
      initialRouteName={route?.params?.route || routes.dashboardTab}
      // android_ripple={null}
      screenOptions={{
        tabBarButton: props => (
          <TouchableOpacity activeOpacity={1} {...props} />
        ),
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: fonts.medium,
        },
        tabBarStyle: {
          backgroundColor: colors.primary,
          height: Platform.OS === 'android' ? 60 : 80,
          // paddingTop: Platform.OS === 'android' && 5,
          paddingTop: 5,
        },
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: '#7E818F',
      }}>
      <Tab.Screen
        name={routes.dashboardTab}
        component={Dashboard}
        options={{
          title: 'Home',
          tabBarIcon: ({color}) => icons.home(color),
          tabBarLabel: ({color, children}) => (
            <Description style={{marginTop: 2}} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.jobs}
        component={JobList}
        options={{
          title: 'Jobs',
          tabBarIcon: ({color}) => icons.job(color),
          tabBarLabel: ({focused, color, children}) => (
            <Description style={{marginTop: 2}} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.account}
        component={Accounts}
        options={{
          title: 'Account',
          tabBarIcon: ({focused}) => (
            <View>
              {user?.image == null ? (
                <View
                  style={{
                    height: 30,
                    width: 30,
                    borderRadius: 15,
                    overflow: 'hidden',
                    backgroundColor: colors.white + '90',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Regular>
                    {user?.first_name
                      ? user?.first_name[0] + user?.last_name[0]
                      : ''}
                  </Regular>
                </View>
              ) : (
                <FastImage
                  source={{uri: IMG_URL + user?.image}}
                  style={{height: 30, width: 30, borderRadius: 100}}
                />
              )}
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: -5,
                  backgroundColor: focused ? colors.white : '#7E818F',
                  padding: 2,
                  borderRadius: 50,
                }}>
                {icons.menu(focused ? colors.black : colors.white, 10)}
              </View>
            </View>
          ),
          tabBarLabel: ({focused, color, children}) => (
            <Description
              style={{marginTop: 2}}
              fontFamily={focused ? 'B' : 'B'}
              color={color}>
              {children}
            </Description>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;
