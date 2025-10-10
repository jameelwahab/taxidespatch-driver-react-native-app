import invokeApi from '../functions/invokeApi';

export const DRIVER_PAYOUT_LIST = ({
  navigation,
  page,
  startDate,
  endDate,
  limit = 10,
}) =>
  invokeApi({
    path: `api/payout/list_payouts_for_driver?start_date=${startDate}&end_date=${endDate}&page=${page}&limit=${limit}`,
    method: 'GET',
  });

export const PAYOUT_DETAIL = ({navigation, id}) =>
  invokeApi({
    path: `api/payout/detail_payout/${id}`,
    navigation,
    method: 'GET',
  });
