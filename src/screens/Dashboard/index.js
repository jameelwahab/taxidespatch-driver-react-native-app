import {Heading, Regular, Title} from '../../components/Typography';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import MyRefreshingControl from '../../components/MyRefreshingControl';
import {FlatList, Image, View} from 'react-native';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {colors} from '../../utils';
import JobView from '../../MajorComponents/JobView';
import {useCallback, useEffect, useState} from 'react';
import EmptyView from '../../components/MyEmptyView';
import {DASHBOARD_DATA, DRIVER_DETAIL} from '../../DAL';
import MyLoader from '../../components/MyLoading';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../redux/reducers/userSlices';
import {useFocusEffect} from '@react-navigation/native';
import {setSettings} from '../../redux/reducers/settingSlice';
import {routes} from '../../navigations/routes';
import {storage} from '../../functions/mmkv';
import LinearGradient from 'react-native-linear-gradient';
import {
  selectCompanySettings,
  setCompanySettings,
} from '../../redux/reducers/companySettingsSlice';

const Dashboard = ({navigation}) => {
  const {user} = useSelector(selectUser);
  const dispatch = useDispatch();
  const [earning, setEarning] = useState(0);
  const [totalJobs, setTotalJobs] = useState(0);
  const [todayList, setTodayList] = useState([]);
  const [upcomeList, setUpComeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const companySettings = useSelector(selectCompanySettings);
  const [timer, setTimer] = useState(0);
  const [dashboardData, setDashBoardDate] = useState({});

  const onRefresh = () => {
    setRefreshing(true);
    getList();
    return null;
  };

  const getList = async () => {
    try {
      const res = await DASHBOARD_DATA({navigation});
      if (!!res && res.code == 200) {
        console.log('Dashboard data', res.dashboard);
        const settings = res?.dashboard?.company_settings;
        setDashBoardDate(res.dashboard);
        setEarning(res.dashboard.total_earning);
        setTotalJobs(res.dashboard.completed_jobs_count);
        setTodayList(res.dashboard.todays_jobs);
        setUpComeList(res.dashboard.upcoming_jobs);
        !!settings && dispatch(setCompanySettings(settings));
        dispatch(
          setSettings({
            privacyURL: res?.dashboard?.privacy_policy,
            termsURL: res?.dashboard?.privacy_policy,
          }),
        );
      }
      setLoading(false);
      setRefreshing(false);
    } catch (e) {
      setLoading(false);
      setRefreshing(false);
    }
  };

  async function getUser() {
    const res = await DRIVER_DETAIL({navigation});
    if (res?.code == 200) {
      dispatch(setUser(res.driver));
      storage.set('user', JSON.stringify(res?.driver));
    }
  }

  const timestamp = time => {
    const updatedAtISO = time;
    const waitingSeconds = Number(user?.company_settings?.waitingTime || 0);
    console.log(updatedAtISO, waitingSeconds, time, '___________');
    if (updatedAtISO && waitingSeconds > 0) {
      const updatedAtMs = new Date(updatedAtISO).getTime();
      const nowMs = Date.now();

      // difference in seconds
      const elapsedSec = Math.floor((nowMs - updatedAtMs) / 1000);

      // remaining waiting time
      const remaining = waitingSeconds - elapsedSec;
      setTimer(remaining > 0 ? remaining : 0);
      // setTimer(10);
    } else {
      setTimer(0);
      storage.delete('status_updated_at');
    }
  };
  const timerLogic = () => {
    const time = storage.getString('status_updated_at');
    console.log(time, 'asyncTime____');
    if (!time) {
      setTimer(0);
      return;
    }
    console.log(time, 'time_____');
    timestamp(time);
  };
  useEffect(() => {
    let interval = null;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            storage.delete('status_updated_at');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer > 0]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getList();
      getUser();
    }, []),
  );

  const statsView = () => {
    return (
      // <View style={{ paddingBottom: 10, marginTop: 20 }}>
      //   <Row alignItems="center" justifyContent="space-between">
      //     <View
      //       style={{
      //         flex: 1,
      //         backgroundColor: colors.white,
      //         borderRadius: 10,
      //         padding: 10,
      //       }}>
      //       <Title color={colors.primary}>Earnings</Title>
      //       <Row alignItems="center" style={{}}>
      //         {/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
      //         <CircaleIconView
      //           icon={() => icons.pound(colors.primary, 18)}
      //           color={colors.secondary}
      //           size={30}
      //         />
      //         {/* {icons.pound(colors.black, 25)} */}
      //         <Heading
      //           style={{ marginLeft: 4 }}
      //           fontSize={30}
      //           color={colors.black}>
      //           {numFormatter(earning)}
      //         </Heading>
      //       </Row>

      //       <View
      //         style={{
      //           backgroundColor: colors.white,
      //           alignItems: 'flex-end',
      //           marginTop: 5,
      //         }}>
      //         <Description color={colors.secondary}>Total earnings</Description>
      //       </View>
      //     </View>

      //     <View
      //       style={{
      //         flex: 1,
      //         marginLeft: 10,
      //         backgroundColor: colors.white,
      //         borderRadius: 10,
      //         padding: 10,
      //       }}>
      //       <Title color={colors.primary}>Jobs</Title>
      //       <Row alignItems="center" style={{}}>
      //         {/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
      //         <CircaleIconView
      //           icon={() => icons.job(colors.primary, 18)}
      //           color={colors.secondary}
      //           size={30}
      //         />
      //         {/* {icons.pound(colors.black, 25)} */}
      //         <Heading
      //           style={{ marginLeft: 4 }}
      //           fontSize={30}
      //           color={colors.black}>
      //           {numFormatter(totalJobs)}
      //         </Heading>
      //       </Row>

      //       <View
      //         style={{
      //           backgroundColor: colors.white,
      //           alignItems: 'flex-end',
      //           marginTop: 5,
      //         }}>
      //         <Description color={colors.secondary}>
      //           Total completed jobs
      //         </Description>
      //       </View>
      //     </View>
      //   </Row>
      // </View>
      <Flex mt={10}>
        <Row alignItems="center" gap={5}>
          <Flex flex={1}>
            <LinearGradient
              colors={['#c0e3ff', '#e2f1fd']}
              style={{
                borderRadius: 8,
              }}>
              <Image
                source={require('../../assets/icons/travel.png')}
                style={[
                  {
                    width: 25,
                    height: 25,
                    position: 'absolute',
                    resizeMode: 'contain',
                    opacity: 0.1,
                    right: 10,
                    top: 10,
                  },
                ]}
              />
              <Flex style={{padding: 10}}>
                <Title fontSize={16} color={colors.primary}>
                  Jobs
                </Title>
                <Row justifyContent="space-between" marginTop={8}>
                  <Heading fontSize={12}>Total Jobs</Heading>
                  <Regular fontSize={10}>
                    {dashboardData?.job_counts?.totalJobs}
                  </Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}>Live Jobs</Heading>
                  <Regular fontSize={10}>
                    {dashboardData?.job_counts?.liveJobs}
                  </Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}>Completed Jobs</Heading>
                  <Regular fontSize={10}>
                    {dashboardData?.job_counts?.completed_jobs_count}
                  </Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}>Waiting Jobs</Heading>
                  <Regular fontSize={10}>
                    {dashboardData?.job_counts?.waitingJobs}
                  </Regular>
                </Row>
              </Flex>
            </LinearGradient>
          </Flex>

          <Flex flex={1}>
            <LinearGradient
              colors={['#c8e6c9', '#ecf6e5']}
              style={{
                borderRadius: 8,
              }}>
              <Image
                source={require('../../assets/icons/moneygbp.png')}
                style={[
                  {
                    width: 25,
                    height: 25,
                    position: 'absolute',
                    resizeMode: 'contain',
                    opacity: 0.1,
                    right: 10,
                    top: 10,
                  },
                ]}
              />
              <Flex style={{padding: 10}}>
                <Title fontSize={16} color={colors.primary}>
                  Earnings
                </Title>
                <Row justifyContent="space-between" marginTop={8}>
                  <Heading fontSize={12}>Total Earnings</Heading>
                  <Regular fontSize={10}>
                    {`${
                      companySettings?.currency == '$' ? '$' : '£'
                    }${Math.round(
                      dashboardData?.driver_details?.total_earnings ?? 0,
                    )}`}
                  </Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}>Total Paid</Heading>
                  <Regular fontSize={10}>{`${
                    companySettings?.currency == '$' ? '$' : '£'
                  }${Math.round(
                    dashboardData?.driver_details?.total_paid ?? 0,
                  )}`}</Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}>Remainings</Heading>
                  <Regular fontSize={10}>{`${
                    companySettings?.currency == '$' ? '$' : '£'
                  }${Math.round(
                    dashboardData?.driver_details?.remaining ?? 0,
                  )}`}</Regular>
                </Row>
                <Row justifyContent="space-between" marginTop={2}>
                  <Heading fontSize={12}></Heading>
                  <Regular fontSize={10}></Regular>
                </Row>
              </Flex>
            </LinearGradient>
          </Flex>
        </Row>
      </Flex>
    );
  };

  const jobsListing = (title, list, type) => {
    return (
      <View style={{marginTop: 5}}>
        <FlatList
          scrollEnabled={false}
          ListHeaderComponent={
            <>
              <Heading
                color={colors.black}
                style={{marginTop: 10, marginBottom: 10}}>
                {title}
              </Heading>
            </>
          }
          data={list}
          ListEmptyComponent={
            !loading && (
              <EmptyView label={`${title.split(' ')[0]} jobs not found`} />
            )
          }
          KeyExtractor={(_, index) => index.toString()}
          renderItem={({item, index}) => (
            <JobView
              item={item}
              index={index}
              type={type}
              from={'dashboard'}
              timer={timer}
            />
          )}
        />
      </View>
    );
  };

  return (
    <RootView isInBottomTab>
      <MyHeader
        redDot={user?.unread_notifications_count > 0}
        hideBackButton
        showNotificationIcon
        title="Dashboard"
        style={{marginHorizontal: -10}}
        rightIconOnPress={() => navigation.navigate(routes.notificationList)}
      />
      <FlatList
        data={[0]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <MyRefreshingControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{paddingBottom: 50}}
        renderItem={() => (
          <>
            {statsView()}
            {todayList?.length > 0 && jobsListing('Today Jobs', todayList)}
            {jobsListing('Upcoming Jobs', upcomeList)}
          </>
        )}
      />

      <MyLoader enable={loading} />
    </RootView>
  );
};

export default Dashboard;
