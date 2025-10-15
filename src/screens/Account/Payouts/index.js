import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyLoader from '../../../components/MyLoading';
import FooterLoader from '../../../components/FooterLoader';
import EmptyView from '../../../components/MyEmptyView';
import MyRefreshControl from '../../../components/MyRefreshingControl';
import {DRIVER_PAYOUT_LIST} from '../../../DAL/payout';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {Description, Regular, Title} from '../../../components/Typography';
import dayjs from 'dayjs';
import {colors, icons} from '../../../utils';
import CircaleIconView from '../../../components/CircleIconView';
import {routes} from '../../../navigations/routes';
import MyChip from '../../../components/MyChip';
import {showErrorToast} from '../../../functions/showToast';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';

const payoutsHistory = ({navigation, route}) => {
  const companySettings = useSelector(selectCompanySettings);
  const pagingRef = useRef({canLoadMore: true, page: 0});
  const [payoutList, setPayoutList] = useState([]);
  const [loaders, setLoaders] = useState({
    overall: false,
    pagination: false,
    refresh: false,
  });
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
  });

  const __renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.payout_view_container}
        activeOpacity={1}
        onPress={() =>
          navigation.navigate(routes.payoutDetail, {payoutId: item?._id})
        }>
        <Flex style={styles.payout_view_wrapper}>
          <Flex>
            <Row alignItems="center">
              <Flex flex={1}>
                <Title>
                  {`${companySettings?.currency == '$' ? '$' : '£'}${
                    item?.amount
                  }`}
                  .00
                </Title>
                <Flex mt={5}>
                  <Description fontSize={10}>
                    {dayjs(item?.date).format('DD-MM-YYYY')}
                  </Description>
                </Flex>
              </Flex>
              <Flex flex={1} alignItems="flex-end">
                <Description fontFamily="M">
                  {item?.payment_method == 'cash'
                    ? 'Cash'
                    : item?.payment_method == 'account'
                    ? 'Account'
                    : 'Cheque'}
                </Description>
                <Flex mt={10}>
                  <Description fontFamily="M">{item?.payout_id}</Description>
                </Flex>
              </Flex>
              <Flex ml={5}>{icons.right(colors.icons, 16)}</Flex>
            </Row>
          </Flex>
        </Flex>
      </TouchableOpacity>
    );
  };

  const filtersView = () => {
    if (!filters.startDate || !filters.endDate) return null;
    return (
      <Row alignItems="center" marginTop={10}>
        <Regular>Filtered by: </Regular>
        <MyChip
          title={`${dayjs(filters.startDate).format('MMM DD, YYYY')} - ${dayjs(
            filters.endDate,
          ).format('MMM DD, YYYY')}`}
          onPress={() => setFilters({startDate: '', endDate: ''})}
        />
      </Row>
    );
  };

  const onEndReached = () => {
    if (pagingRef.current.canLoadMore) {
      pagingRef.current.canLoadMore = false;
      setLoaders({
        overall: false,
        pagination: true,
        refresh: false,
      });
      getPayoutList();
    }
  };

  const onRefresh = () => {
    pagingRef.current.page = 0;
    pagingRef.current.canLoadMore = false;
    setLoaders({
      overall: false,
      pagination: false,
      refresh: true,
    });
    getPayoutList();
  };

  const disableLoader = () => {
    setLoaders({
      overall: false,
      pagination: false,
      refresh: false,
    });
  };

  const getPayoutList = async () => {
    let start_date = '';
    let end_date = '';
    if (!!filters.startDate) {
      start_date = dayjs(filters.startDate).format('YYYY-MM-DD');
      end_date = dayjs(filters.endDate).format('YYYY-MM-DD');
    }
    try {
      const res = await DRIVER_PAYOUT_LIST({
        navigation,
        page: pagingRef.current.page,
        startDate: start_date,
        endDate: end_date,
      });
      if (res.code == 200) {
        setPayoutList(
          pagingRef.current.page == 0
            ? res.payouts
            : [...payoutList, ...res.payouts],
        );
        let count =
          pagingRef.current.page == 0
            ? res?.payouts.length
            : res?.payouts.length + payoutList.length;
        if (count < res?.count) {
          pagingRef.current.page++;
          pagingRef.current.canLoadMore = true;
        } else {
          pagingRef.current.canLoadMore = false;
        }
      } else {
        showErrorToast(res.message);
      }
    } catch (e) {
      console.log(e, 'Api err');
    } finally {
      disableLoader();
    }
  };

  useEffect(() => {
    setFilters({
      startDate: route?.params?.values.startDate,
      endDate: route?.params?.values.endDate,
    });
  }, [route?.params?.values]);

  useEffect(() => {
    try {
      pagingRef.current.page = 0;
      pagingRef.current.canLoadMore = false;
      setPayoutList([]);
      setLoaders({
        overall: true,
        pagination: false,
        refresh: false,
      });
      getPayoutList();
    } catch (err) {
      console.log(err, 'err___');
    }
  }, [filters]);
  return (
    <RootView>
      <MyHeader
        title="Payouts"
        rightIconOnPress={() =>
          navigation.navigate(routes?.earningFilter, {filters, from: 'payouts'})
        }
        rightIcon={() => (
          <CircaleIconView
            icon={() => icons.filter(colors.white, 16)}
            color={colors.secondary}
            size={25}
            noOpacity
          />
        )}
      />
      {filtersView()}
      <Flex flex={1}>
        <FlatList
          data={payoutList}
          keyExtractor={item => item?._id}
          onEndReached={onEndReached}
          renderItem={__renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={!loaders?.overall && <EmptyView />}
          contentContainerStyle={{paddingVertical: 10}}
          refreshControl={
            <MyRefreshControl
              onRefresh={onRefresh}
              refreshing={loaders?.refresh}
            />
          }
          ListFooterComponent={<FooterLoader isVisible={loaders?.pagination} />}
        />
      </Flex>
      <MyLoader enable={loaders.overall} />
    </RootView>
  );
};

export default payoutsHistory;

const styles = StyleSheet.create({
  payout_view_container: {
    marginBottom: 10,
  },
  payout_view_wrapper: {
    borderRadius: 8,
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingLeft: 15,
    paddingRight: 8,
  },
});
