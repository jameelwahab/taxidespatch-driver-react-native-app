import invokeApi from '../functions/invokeApi';

export const NOTIFICATION_LIST = ({navigation}) =>
  invokeApi({
    path: 'api/notification/list_user_notification',
    method: 'GET',
    navigation,
  });

export const ACCEPT_JOB_REQUEST = ({navigation, jobId, action}) =>
  invokeApi({
    path: `api/jobs/accept_job_request/${jobId}?action=${action}`,
    method: 'GET',
    navigation,
  });

export const UPDATE_FCM_TOKEN = ({navigation, data}) =>
  invokeApi({
    path: `api/app_api/update_fcm_token`,
    method: 'PUT',
    navigation,
    postData: data,
  });
