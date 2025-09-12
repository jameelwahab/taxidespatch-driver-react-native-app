import invokeApi from '../functions/invokeApi';

export const EARNING_DETAILS = ({
  navigation,
  data,
  page = undefined,
  limit = 10,
}) =>
  invokeApi({
    path: `api/init/driver_earnings_v1?page=${page}&limit=${limit}`,
    method: 'POST',
    navigation,
    postData: data,
  });
