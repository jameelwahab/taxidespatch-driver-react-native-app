import axios from 'axios';
import { API_KEY, colors, domain } from '../utils';
import { storage } from './mmkv';
import { showErrorToast } from './showToast';
import { routes } from '../navigations/routes';

const invokeApi = async ({
  path = '',
  method = 'GET',
  showConsole = __DEV__,
  postData,
  hasToken = false,
  noBaseUrl = false,
  headers,
  navigation,
  noAlerts = false,
}) => {
  const token = storage.getString('token');

  const reqObj = {
    method,
    url: noBaseUrl ? path : domain + path,
    headers: {
      ...headers,
      'x-sh-auth': token,
      'x-sh-key': API_KEY,
    },
  };

  let results;

  if (method != 'GET') {
    reqObj.data = postData;
  }

  if (showConsole && __DEV__) {
    console.log(
      `<===REQUEST-OBJECT===>\t %c${path} \n`,
      'background:#FF0; color: #000',
      reqObj,
    );
  }

  try {
    results = await axios(reqObj);
    if (showConsole && __DEV__) {
      console.log(
        `<===Api-Success-Result===>\t %c${path} \n`,
        'background:#0F0; color: #000',
        results,
      );
    }
    return results.data;
  } catch (error) {
    if (showConsole && __DEV__) {
      console.log(
        `<===Api-Error===>\t %c${path} \n`,
        'background:#F00; color: #FFF',
        error?.response,
      );
    }

    if (error.code == 'ERR_NETWORK') {
      if (!noAlerts) {
        showErrorToast({
          body: 'No Internet Connection',
          title: 'Network Error',
        });
      }
      return {
        code: 'ERR_NETWORK',
        message: 'No Internet Connection',
      };
    } else if (error.status === 401) {
      // showErrorToast({
      //   body: 'Please login again',
      //   title: 'Authentication failed',
      // });
      storage.getAllKeys().map(el => storage.delete(el));
      if (navigation) {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: routes.login,
            },
          ],
        });
      }
    } else {
      if (!noAlerts) {
        if (!!error?.response?.data?.message) {
          showErrorToast({
            body: error?.response?.data?.message,
            title: 'Error',
            bgColor: colors.icon,
          });
        } else {
          showErrorToast({ body: error.message, title: 'Error' });
        }
      }
    }

    return {
      code: error.response.status,
      message: error.response.data.message
        ? error.response.data.message
        : error?.message,
    };
  }
};

export default invokeApi;
