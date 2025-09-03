import invokeApi from '../functions/invokeApi';

export const DASHBOARD_DATA = ({navigation}) =>
  invokeApi({
    path: 'api/init/driver_dashboard_v1',
    method: 'GET',
    navigation,
  });
