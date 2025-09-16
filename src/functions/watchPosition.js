import BackgroundService from 'react-native-background-actions';
import Geolocation from 'react-native-geolocation-service';
import {Platform, ToastAndroid} from 'react-native';
import {store} from '../redux';
import {setCurrLocation} from '../redux/reducers/locationSlice';
import checkLocation from './checkLocation';
import {io} from 'socket.io-client';
import {socketUrl} from '../utils';
import {setSocket} from '../redux/reducers/userSlices';

let watchId = null;
// let val = 0;
const sleep = time => new Promise(resolve => setTimeout(resolve, time));

const connectSocket = (position, jobId) => {
  try {
    const states = store.getState();
    let socket = states?.user?.socket;

    if (!socket) {
      const socketUrlWithHandshake = `${socketUrl}?user_id=${states?.user?.user?.user_id}`;
      console.log(socketUrlWithHandshake, 'socketUrlWithHandshake');
      socket = io(socketUrlWithHandshake);
      store.dispatch(setSocket(socket));
    }

    const socketEmitObj = {
      location: {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        // val: val++,
      },
      job_id: jobId,
    };

    console.log(socketEmitObj, 'socketEmitObj');
    socket.emit('update_location', socketEmitObj);
  } catch (e) {
    console.log(e, 'Socket connection error');
  }
};

const backgroundLocationTask = async ({interval, jobId}) => {
  console.log('backgroundLocationTask started');

  watchId = Geolocation.watchPosition(
    position => {
      console.log(position, '[BG] position');

      // if (Platform.OS === 'android') {
      //   ToastAndroid.show(
      //     `lat: ${position.coords.latitude}, lng: ${position.coords.longitude}`,
      //     ToastAndroid.SHORT
      //   );
      // }

      connectSocket(position, jobId);

      store.dispatch(
        setCurrLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      );
    },
    error => {
      console.error('[BG] Location error:', error);
    },
    {
      enableHighAccuracy: true,
      distanceFilter: 15,
      interval: 5000,
      fastestInterval: 2000,
      timeout: 20000,
      maximumAge: 5000,
      forceRequestLocation: true,
      showLocationDialog: true,
      showsBackgroundLocationIndicator: true,
    },
  );

  console.log('watchId', watchId);

  while (BackgroundService.isRunning()) {
    await sleep(interval);
  }
};

export const startBackgroundLocationTracking = async jobId => {
  const hasPermission = await checkLocation();
  console.log('Permission:', hasPermission);
  if (!hasPermission) return;

  const isRunning = BackgroundService.isRunning();
  if (isRunning) {
    console.log('[INFO] Background service already running.');
    return;
  }

  await BackgroundService.start(backgroundLocationTask, {
    taskName: 'LocationTracking',
    taskTitle: 'Driver Mode Active',
    taskDesc: 'Tracking your location',
    taskIcon: {
      name: 'ic_launcher',
      type: 'mipmap',
    },
    color: '#00aaff',
    parameters: {interval: 1000, jobId},
    isForeground: true,
  });
};

export const stopBackgroundLocationTracking = async () => {
  console.log('Stopping background tracking, watchId:', watchId);

  if (watchId !== null) {
    Geolocation.clearWatch(watchId);
    watchId = null;
  }

  const isRunning = BackgroundService.isRunning();
  if (isRunning) {
    await BackgroundService.stop();
  }
};
