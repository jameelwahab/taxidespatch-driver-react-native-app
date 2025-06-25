import BackgroundService from 'react-native-background-actions';
import Geolocation from '@react-native-community/geolocation';
import {PermissionsAndroid, Platform} from 'react-native';
import {store} from '../redux';
import {setCurrLocation} from '../redux/reducers/locationSlice';
import checkLocation from './checkLocation';
import {io} from 'socket.io-client';
import {socketUrl} from '../utils';
import {setSocket} from '../redux/reducers/userSlices';

let watchId = null;

const sleep = time => new Promise(resolve => setTimeout(resolve, time));

const connectSocket = (position, jobId) => {
  try {
    let states = store.getState();
    let socket = null;
    if (states.socket) {
      socket = states.socket;
    } else {
      socket = io(socketUrl + '?user_id=' + states?.user?.user?.user_id);
      store.dispatch(setSocket(socket));
    }
    socket.emit('update_location', {
      location: {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      },
      job_id: jobId,
    });
  } catch (e) {
    console.log(e, 'error');
  }
};

const backgroundLocationTask = async ({interval, jobId}) => {
  watchId = Geolocation.watchPosition(
    position => {
      connectSocket(position, jobId);
      store.dispatch(
        setCurrLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      );
      console.log('[BG] Location:', position);
      // 🔥 Dispatch to Redux
      // store.dispatch(setCurrLocation({latitude, longitude}));
    },
    error => {
      console.error('[BG] Location error:', error);
    },
    {
      enableHighAccuracy: false,
      distanceFilter: 1,
      interval,
      fastestInterval: interval,
      useSignificantChanges: false,
      showsBackgroundLocationIndicator: true,
    },
  );

  while (BackgroundService.isRunning()) {
    await sleep(1000);
  }
};

export const startBackgroundLocationTracking = async jobId => {
  const hasPermission = await checkLocation();
  if (!hasPermission) return;
  const isRunning = BackgroundService.isRunning();
  if (isRunning) {
    console.log('[INFO] Background service already running.');
    return;
  }

  await BackgroundService.start(backgroundLocationTask, {
    taskName: 'LocationTracking',
    taskTitle: 'Tracking your location',
    taskDesc: 'Running in background',
    taskIcon: {
      name: 'ic_launcher',
      type: 'mipmap',
    },
    color: '#00aaff',
    parameters: {interval: 1000, jobId}, // 10 sec
    isForeground: true,
  });
};

export const stopBackgroundLocationTracking = async () => {
  if (watchId !== null) {
    Geolocation.clearWatch(watchId);
    watchId = null;
  }
  await BackgroundService.stop();
};

const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
    ]);

    return (
      granted['android.permission.ACCESS_FINE_LOCATION'] ===
        PermissionsAndroid.RESULTS.GRANTED &&
      granted['android.permission.ACCESS_BACKGROUND_LOCATION'] ===
        PermissionsAndroid.RESULTS.GRANTED
    );
  }
  return true;
};
