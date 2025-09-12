/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import {getMessaging} from '@react-native-firebase/messaging';
import {getApp} from '@react-native-firebase/app';
import {useEffect} from 'react';

const messaging = getMessaging(getApp());

messaging.setBackgroundMessageHandler(async remoteMessage => {
  console.log('Background FCM Message:', remoteMessage);
});

AppRegistry.registerComponent(appName, () => App);
