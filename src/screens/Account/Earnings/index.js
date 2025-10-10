import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView';
import MyRefreshingControl from '../../../components/MyRefreshingControl';
import {FlatList, View} from 'react-native';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import {colors, icons} from '../../../utils';
import {Row} from '../../../UIComponents/FlexViews';
import CircaleIconView from '../../../components/CircleIconView';
import {useEffect, useRef, useState} from 'react';
import JobView from '../../../MajorComponents/JobView';
import MyChip from '../../../components/MyChip';
import {routes} from '../../../navigations/routes';
import dayjs from 'dayjs';
import numFormatter from '../../../functions/clipCount';
import {EARNING_DETAILS} from '../../../DAL';
import MyLoader from '../../../components/MyLoading';
import FooterLoader from '../../../components/FooterLoader';
import EmptyView from '../../../components/MyEmptyView';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';

const Earnings = ({navigation, route}) => {
  const companySettings = useSelector(selectCompanySettings);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState({
    overall: false,
    refreshing: false,
    pagination: false,
  });
  const pagination = useRef({page: 0, canLoadMore: false});

  const [user, setUser] = useState({});

  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
  });

  async function loadMore() {
    if (pagination.current.canLoadMore && pagination.current.page != 0) {
      pagination.current.canLoadMore = false;
      setLoading({...loading, pagination: true});
      getEarningDetails();
    }
  }

  function filterList() {
    return list.filter(el => el.job_status == 'completed');
  }

  async function getEarningDetails() {
    try {
      let data = {};
      if (!!filters.startDate) {
        data = {
          start_date: dayjs(filters.startDate).format('YYYY-MM-DD'),
          end_date: dayjs(filters.endDate).format('YYYY-MM-DD'),
        };
      }
      const res = await EARNING_DETAILS({
        navigation,
        data,
        page: pagination.current.page,
      });

      if (res.code == 200) {
        setList(
          pagination.current.page == 0
            ? res?.dashboard?.completed_jobs
            : [...list, ...res.dashboard.completed_jobs],
        );
        setUser({
          total_earning: res?.dashboard?.total_earning,
          job_count: res?.dashboard?.completed_jobs_count,
        });

        let length =
          pagination.current.page == 0
            ? res.dashboard.completed_jobs.length
            : list.length + res.dashboard.completed_jobs.length;

        if (length < res.dashboard.completed_jobs_count) {
          pagination.current.page++;
          pagination.current.canLoadMore = true;
        } else {
          pagination.current.canLoadMore = false;
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading({overall: false, refreshing: false, pagination: false});
    }
  }

  useEffect(() => {
    pagination.current.page = 0;
    pagination.current.canLoadMore = false;
    setLoading({...loading, overall: true});
    getEarningDetails();
  }, [filters]);

  useEffect(() => {
    setFilters({
      startDate: route?.params?.values.startDate,
      endDate: route?.params?.values.endDate,
    });
  }, [route?.params?.values]);

  const onRefresh = () => {
    pagination.current.page = 0;
    pagination.current.canLoadMore = false;
    setLoading({...loading, refreshing: true});
    getEarningDetails();
    return null;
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

  const statsView = () => {
    return (
      <View style={{paddingBottom: 10, marginTop: 10}}>
        <Row alignItems="center" justifyContent="space-between">
          <View
            style={{
              flex: 1,
              backgroundColor: colors.white,
              borderRadius: 10,
              padding: 10,
            }}>
            <Title color={colors.primary}>Earnings</Title>
            <Row alignItems="center" style={{}}>
              {/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
              <CircaleIconView
                icon={() => {
                  return companySettings?.currency == '$'
                    ? icons.usd(colors.primary, 18)
                    : icons.pound(colors.primary, 18);
                }}
                color={colors.secondary}
                size={30}
              />
              {/* {icons.pound(colors.black, 25)} */}
              <Heading
                style={{marginLeft: 4}}
                fontSize={30}
                color={colors.black}>
                {numFormatter(user.total_earning || 0)}
              </Heading>
            </Row>
            <View
              style={{
                backgroundColor: colors.white,
                alignItems: 'flex-end',
                marginTop: 5,
              }}>
              <Description color={colors.secondary}>Total earnings</Description>
            </View>
          </View>

          <View
            style={{
              flex: 1,
              marginLeft: 10,
              backgroundColor: colors.white,
              borderRadius: 10,
              padding: 10,
            }}>
            <Title color={colors.primary}>Jobs</Title>
            <Row alignItems="center" style={{}}>
              {/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
              <CircaleIconView
                icon={() => icons.job(colors.primary, 18)}
                color={colors.secondary}
                size={30}
              />
              {/* {icons.pound(colors.black, 25)} */}
              <Heading
                style={{marginLeft: 4}}
                fontSize={30}
                color={colors.black}>
                {numFormatter(user.job_count || 0)}
              </Heading>
            </Row>
            <View
              style={{
                backgroundColor: colors.white,
                alignItems: 'flex-end',
                marginTop: 5,
              }}>
              <Description color={colors.secondary}>
                Total completed jobs
              </Description>
            </View>
          </View>
        </Row>
      </View>
    );
  };

  const joblisting = () => {
    return (
      <View style={{marginTop: 10}}>
        <Title style={{marginBottom: 5}}>Completed Jobs</Title>
        <FlatList
          scrollEnabled={false}
          data={list}
          ListEmptyComponent={!loading.overall && <EmptyView />}
          renderItem={({item, index}) => (
            <JobView
              item={item}
              index={index}
              hideStatus
              fromType={'earning'}
              tab={'0'}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 50}}
        />
      </View>
    );
  };

  return (
    <RootView>
      <MyHeader
        title="Total Earnings"
        rightIconOnPress={() =>
          navigation.navigate(routes?.earningFilter, {filters})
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
      <FlatList
        data={[1]}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<FooterLoader isVisible={loading?.pagination} />}
        onEndReached={loadMore}
        refreshControl={
          <MyRefreshingControl
            refreshing={loading.refreshing}
            onRefresh={onRefresh}
          />
        }
        KeyExtractor={(_, index) => index.toString()}
        renderItem={() => (
          <>
            {filtersView()}
            {statsView()}
            {joblisting()}
          </>
        )}
      />

      <MyLoader enable={loading.overall && !loading.refreshing} />
    </RootView>
  );
};

export default Earnings;
