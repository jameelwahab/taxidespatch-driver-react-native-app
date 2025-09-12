import invokeApi from '../functions/invokeApi';

export const UPDATE_THE_DRIVER = ({data}) =>
  invokeApi({
    path: `api/driver/update_driver_app`,
    method: 'PUT',
    postData: data,
  });

export const DRIVER_DETAIL = ({navigation}) =>
  invokeApi({
    path: 'api/driver/detail_driver_app',
    navigation,
  });

export const UPDATE_JOB_FEEDBACK = ({navigation, fedId, data}) =>
  invokeApi({
    path: `api/jobs/update_job_feedback/${fedId}`,
    method: 'PUT',
    postData: data,
  });
