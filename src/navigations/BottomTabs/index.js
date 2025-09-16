import {
  View,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import React, { useEffect, useRef } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../screens/Dashboard';
import { IMG_URL, colors, fonts, icons } from '../../utils';
import { routes } from '../routes';
import { Description, Regular } from '../../components/Typography';
import Accounts from '../../screens/Account';
import JobList from '../../screens/Jobs/JobList';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, setUser } from '../../redux/reducers/userSlices';
import FastImage from 'react-native-fast-image';
import { getMessaging } from '@react-native-firebase/messaging';
import { getApp } from '@react-native-firebase/app';
import { AndroidSoftInputModes } from 'react-native-keyboard-controller';
import notificationHandler from '../../functions/notificationHandler';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

const Tab = createBottomTabNavigator();

const BottomTabs = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(selectUser);
  const userRef = useRef(user);

  // keep latest user in a ref for async callbacks
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  async function requestUserPermissionAndCreateChannel() {
    const authorizationStatus = await notifee.requestPermission();
    console.log(authorizationStatus,"authorizationStatus")
    if (authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED) {
      console.log('Notification permission granted');
    } else {
      console.log('Notification permission denied');
    }

    if (Platform.OS === "android") {
      notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH
      });
    }
  }
  useEffect(() => {
    setTimeout(() => {
      requestUserPermissionAndCreateChannel();
    }, 500);

    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          break;
        case EventType.PRESS:
          notificationHandler({ navigation, notification: detail.notification })
          break;
      }
    });


    const unsubscribe1 = messaging().onMessage(async remoteMessage => {
      console.log("onMessage", remoteMessage)

      // notifee.incrementBadgeCount()
      await notifee.displayNotification({
        title: remoteMessage?.notification?.title,
        body: remoteMessage?.notification?.body,
        data: remoteMessage?.data,
        id: remoteMessage?.messageId,
        android: {
          channelId: "default",
          // smallIcon: "ic_stat_name",
          color: colors.primary,
        },
        ios: {
          sound: "default"
        }
      });
    });

    const unsubscribe2 = messaging().onNotificationOpenedApp(notification => {
      if (notification) {
        notificationHandler({ navigation, notification })
      }
    });

    messaging().getInitialNotification().then(notification => {
      if (notification) {
        notificationHandler({ navigation, notification })
      }
    });

    return () => {
      try {
        unsubscribe?.();
        unsubscribe1?.();
        unsubscribe2?.();
      } catch (e) {

      }
    }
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
          tabBarIcon: ({ color }) => icons.home(color),
          tabBarLabel: ({ color, children }) => (
            <Description style={{ marginTop: 2 }} fontFamily={'B'} color={color}>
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
          tabBarIcon: ({ color }) => icons.job(color),
          tabBarLabel: ({ focused, color, children }) => (
            <Description style={{ marginTop: 2 }} fontFamily={'B'} color={color}>
              {children}
            </Description>
          ),
        }}
      />

      <Tab.Screen
        name={routes.account}
        component={Accounts}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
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
                  source={{ uri: IMG_URL + user?.image }}
                  style={{ height: 30, width: 30, borderRadius: 100 }}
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
          tabBarLabel: ({ focused, color, children }) => (
            <Description
              style={{ marginTop: 2 }}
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
