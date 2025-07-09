import invokeApi from '../functions/invokeApi';

export const INIT_WITHOUT_TOKEN = () =>
  invokeApi({
    path: `api/init/init_without_token`,
    method: 'GET',
  });