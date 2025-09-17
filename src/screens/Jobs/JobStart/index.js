import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {
  StyleSheet,
  View,
  Animated,
  Pressable,
  ScrollView,
  Linking,
  ImageBackground,
  Image,
  useAnimatedValue,
  TouchableOpacity,
  Alert,
  TouchableHighlight,
  Platform,
} from 'react-native';
import SwipeButton from 'rn-swipe-button';
import { colors, fonts, googleApiKey, icons } from '../../../utils';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import { useCallback, useEffect, useRef, useState } from 'react';
import Divider from '../../../UIComponents/Divider';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import { routes } from '../../../navigations/routes';
import CircaleIconView from '../../../components/CircleIconView';
import MyLoader from '../../../components/MyLoading';
import { JOB_DETAILS, JOBS_STATUS } from '../../../DAL';
import { showErrorToast, showInfoToast } from '../../../functions/showToast';
import distanceCalculate from '../../../functions/distanceCalculate';
import checkLocation from '../../../functions/checkLocation';
import MapView, { Circle, Marker } from 'react-native-maps';
import { useSelector } from 'react-redux';
import { selectCurrLocation } from '../../../redux/reducers/locationSlice';
import { startBackgroundLocationTracking } from '../../../functions/watchPosition';
import { isObject } from 'formik';
import isArray from '../../../functions/isArray';
import { FloatingAction } from 'react-native-floating-action';
import FadeInView from '../../../animation/FadeView';
import { Menu, MenuItem } from 'react-native-material-menu';
import dayjs from 'dayjs';
import { selectUser } from '../../../redux/reducers/userSlices';
import { storage } from '../../../functions/mmkv';
import DoubleTap from '../../../components/DoubleTab';
import { IconButton } from '../../../components/Buttons';
import formatDistance from '../../../functions/formatDistance';

let forceResetLastButton = null;
let forceCompleteCallback = null;

const actions = [
  {
    text: 'Apple Map',
    icon: icons.apple(),
    name: 'apple',
    position: 1,
    color: colors.white,
  },
  {
    text: 'Google Map',
    icon: icons.google(),
    name: 'google',
    position: 2,
    color: colors.white,
  },
  {
    text: 'Waze Map',
    icon: icons.waze(),
    name: 'waze',
    position: 3,
    color: colors.white,
  },
];

const JobStart = ({ navigation, route }) => {
  const { jobId } = route.params;
  const { user } = useSelector(selectUser);
  const doubleTab = useRef(null);
  const { currLocation } = useSelector(selectCurrLocation);
  const [job_routes, setJobRoutes] = useState([]);
  const [fabVisible, setFabVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(true);

  const [currPoint, setCurrPoint] = useState(0);
  const opacityEffect = useAnimatedValue(1);
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState(null);
  const [timer, setTimer] = useState(null);
  const [finishSwipeAnimDuration, setFinishSwipeAnimDuration] = useState(400);


  const getJobDetails = async () => {
    setLoading(true);
    const res = await JOB_DETAILS({ jobId, navigation });
    if (res.code == 200) {
      console.log(res, 'res_______');
      setItem(res?.job);
      setJobRoutes(res?.job?.job_routes);
      setLoading(false);
      someCheck();
      if (
        isArray(res?.job?.job_routes) &&
        res?.job?.job_routes[res?.job?.job_routes.length - 1].route_status ==
        'dropped'
      ) {
        navigation.replace(routes.jobFinish, { jobId });
      }
      for (let i = res?.job?.job_routes.length - 1; i >= 0; i--) {
        if (
          res?.job?.job_routes[i].route_status == 'dropped' ||
          res?.job?.job_routes[i].route_status == 'picked' ||
          res?.job?.job_routes[i].location.lng == undefined
        ) {
          if (
            res.job.job_routes[i + 1].route_status == 'reached' &&
            res.job.job_routes[i + 1].purpose == 'pickup'
          ) {
            const statusUpdatedAt = res.job.job_routes[i + 1].status_updated_at;
            const driverWaitingTime = res?.job?.company_settings?.waitingTime;
            // storage.set('status_updated_at', time);
            timestamp(statusUpdatedAt, driverWaitingTime);
          }

          setCurrPoint(++i);
          break;
        }
        if (i == 0) {
          if (
            res.job.job_routes[i].route_status == 'reached' &&
            res.job.job_routes[i].purpose == 'pickup'
          ) {
            const statusUpdatedAt = res.job.job_routes[i].status_updated_at;
            const driverWaitingTime = res?.job?.company_settings?.waitingTime;
            // storage.set('status_updated_at', time);
            timestamp(statusUpdatedAt, driverWaitingTime);
          }
        }
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval = null;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            // storage.delete('status_updated_at');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer > 0]);

  useEffect(() => {
    getJobDetails();
  }, []);

  const timestamp = (statusUpdatedAt, driverWaitingTime) => {
    console.log('timeSta____');
    const updatedAtISO = statusUpdatedAt;
    const waitingSeconds = Number(driverWaitingTime) * 60;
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
      setTimer(null);
      // storage.delete('status_updated_at');s
    }
  };
  // console.log(item, 'job');
  console.log(item?.company_settings, "item?.company_settings")
  const isReached = () => {
    // console.log(currLocation, 'Position');
    if (!isObject(currLocation)) return false;
    let distance = distanceCalculate(
      currLocation?.latitude,
      currLocation?.longitude,
      job_routes[currPoint].location.lat,
      job_routes[currPoint].location.lng,
    );

    // console.log(distance < 150, 'distance 123');
    if (item?.company_settings?.is_radius_restriction_enable) {
      if (distance < item?.company_settings?.radius) {
        return true;
      } else {
        return false;
      }
    } else {
      return true
    }
  };

  const distanceToLocation = () => {
    if (!isObject(currLocation)) return '';
    let distance = distanceCalculate(
      currLocation?.latitude,
      currLocation?.longitude,
      job_routes[currPoint].location.lat,
      job_routes[currPoint].location.lng,
    );

    return distance;
  };
  useEffect(() => {
    startBackgroundLocationTracking(jobId);
  }, []);

  const forceResetButtonCallback = useCallback(() => {
    forceResetLastButton?.();
    setInterval(() => setFinishSwipeAnimDuration(400), 1000);
  }, []);

  async function someCheck() {
    const res = await checkLocation();
    if (res == false) forceResetButtonCallback();
  }

  const handleActionPress = name => {
    if (name === 'apple') {
      openMap();
    } else if (name === 'google') {
      googleMap();
    } else if (name === 'waze') {
      openWazeApp();
    }
  };
  const openMap = () => {
    let lat = job_routes[currPoint].location.lat;
    let lng = job_routes[currPoint].location.lng;
    let label = 'en';
    const scheme = Platform.select({
      ios: `maps://?q=${label}&ll=${lat},${lng}`,
      android: `geo:${lat},${lng}?q=${lat},${lng}(${label})`,
    });

    if (scheme) {
      Linking.openURL(scheme).catch(err =>
        console.error('Error opening map: ', err),
      );
    }
  };

  const googleMap = () => {
    const lat = job_routes[currPoint].location.lat;
    const lng = job_routes[currPoint].location.lng;

    // Google Maps direction link
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    Linking.openURL(url).catch(err =>
      console.error('Error opening Google Maps: ', err),
    );
  };

  const openWazeApp = () => {
    const lat = job_routes[currPoint].location.lat;
    const lng = job_routes[currPoint].location.lng;

    const url = `waze://?ll=${lat},${lng}&navigate=yes`;

    Linking.openURL(url).catch(() => {
      // Fallback: browser me open kare
      Linking.openURL(`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`);
    });
  };

  async function handleSwipe() {
    const permission = await checkLocation();

    if (!permission) {
      forceResetButtonCallback();
      return;
    }

    setLoading(true);

    try {
      const res = await JOBS_STATUS({
        navigation,
        data: {
          job_id: jobId,
          job_route_id: job_routes[currPoint]._id,
          route_status: routeDiff(),
        },
      });

      if (!!res && res.code == 200) {
        setLoading(false);
        setJobRoutes(res.job.job_routes);
        console.log(currPoint);
        if (
          res.job.job_routes[currPoint].route_status == 'reached' &&
          res.job.job_routes[currPoint].purpose == 'pickup'
        ) {
          const time = res.job.job_routes[currPoint].status_updated_at;
          // storage.set('status_updated_at', time);
          const driverWaitingTime =
            Number(user?.company_settings?.waitingTime) * 60;
          setTimer(driverWaitingTime > 0 ? driverWaitingTime : 0);
        } else {
          storage.delete('status_updated_at');
          const afterDelete = storage.getString('status_updated_at');
        }
        if (
          currPoint == job_routes.length - 1 &&
          res.job.job_routes[currPoint].route_status == 'dropped'
        )
          navigation.replace(routes.jobFinish, { jobId, lastPickup: true });
        else {
          if (
            res.job.job_routes[currPoint].route_status == 'picked' ||
            res.job.job_routes[currPoint].route_status == 'dropped'
          ) {
            setCurrPoint(currPoint + 1);
          }
        }
      } else {
        setLoading(false);
        showErrorToast({
          body: res.message,
          title: 'Errors',
        });
      }
    } catch (e) {
      console.log(e, 'error');
      setLoading(false);
      showErrorToast({
        body: 'Something went wrong please contact support',
        title: 'Errors',
      });
    } finally {
      forceResetButtonCallback();
    }
  }

  function routeDiff() {
    if (
      job_routes[currPoint]?.route_status == undefined ||
      job_routes[currPoint]?.route_status == 'pending'
    )
      return 'heading_toward';
    else if (job_routes[currPoint]?.route_status == 'heading_toward')
      return 'reached';
    else if (job_routes[currPoint]?.route_status == 'reached')
      return job_routes[currPoint]?.purpose == 'pickup' ? 'picked' : 'dropped';
    else if (job_routes[currPoint]?.route_status == 'picked')
      return 'heading_toward';
  }

  const callBack = () => {
    setCurrPoint(currPoint + 2);
  };

  const lastJobRoute = () => {
    if (currPoint + 1 == job_routes.length - 1) return true;
  };

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacityEffect, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityEffect, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currPoint]);

  const topView = () => {
    return (
      <Pressable style={styles.map_container}>
        <Animated.View
          // pointerEvents="none"
          style={{ marginHorizontal: -10, flex: 1 }}>
          <MapView
            showsUserLocation={false}
            customMapStyle={[
              {
                featureType: 'poi',
                stylers: [{ visibility: 'off' }],
              },
            ]}
            //  ref={mapRef}
            style={StyleSheet.absoluteFillObject}
            initialRegion={{
              latitude: job_routes[currPoint].location.lat,
              longitude: job_routes[currPoint].location.lng,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
            zoomEnabled={true}
            scrollEnabled={true}
            rotateEnabled={true}>
            <Marker
              coordinate={{
                latitude: job_routes[currPoint]?.location?.lat,
                longitude: job_routes[currPoint]?.location?.lng,
              }}
            />
            {console.log(currLocation, "currLocation")}
            {isObject(currLocation) && (
              <Marker
                coordinate={{
                  latitude: currLocation?.latitude,
                  longitude: currLocation?.longitude,
                }}
                image={require('../../../assets/icons/carpin.png')}
              />
            )}

          </MapView>
        </Animated.View>

        {/*=======direction button=======*/}
        <View style={styles.direction_btn_wrapper}>
          <FloatingAction
            actions={actions}
            floatingIcon={
              <Flex alignItems="center" justifyContent="center">
                {icons.direction()}
                <Title fontSize={8}>Direction</Title>
              </Flex>
            }
            color={colors.white}
            onPressItem={handleActionPress}
            showBackground={false}
          />
        </View>
      </Pressable>
    );
  };

  const headerMenu = () => {
    return (
      <Menu
        visible={menuVisible}
        anchor={
          <TouchableOpacity
            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            style={{ marginRight: -20 }}
            onPress={() => setMenuVisible(true)}>
            {icons.threeDots(colors.white, 15)}
          </TouchableOpacity>
        }
        onRequestClose={() => setMenuVisible(false)}>
        {/* {job_routes[currPoint]?.route_status == 'reached' &&
          job_routes[currPoint]?.purpose == 'pickup' &&
          timer == 0 && (
            <MenuItem
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate(routes.jobFinish, {
                  jobId,
                  type: 'cancelJob',
                });
              }}>
              <Regular fontSize={14}>No Show</Regular>
            </MenuItem>
          )}

        <MenuDivider /> */}

        {/* <MenuItem
          onPress={() => {
            setMenuVisible(false);
            navigation.navigate(routes.passengerBanner, {
              title: job_routes[currPoint].passenger_name,
            });
          }}>
          <Regular fontSize={14}>Banner</Regular>
        </MenuItem>
        <MenuDivider /> */}
        <MenuItem
          onPress={() => {
            setMenuVisible(false);
            navigation.navigate(routes.jobsDetail, {
              type: 'upcoming',
              jobId,
            });
          }}>
          <Regular fontSize={14}>Job Detail</Regular>
        </MenuItem>
      </Menu>
    );
  };

  console.log(routeDiff(), 'routeDiff');

  const swiperBtn = ({ onSwipeStart, onSwipeEnd }) => {
    return (

      <View
        style={{
          marginTop: 'auto',
          position: 'absolute',
          width: '100%',
          bottom: 0,
          paddingBottom: 20,

          backgroundColor: '#f5f5f5',
        }}>
        {/* {distanceToLocationView()} */}
        <SwipeButton

          railBackgroundColor={
            routeDiff() == 'reached' || routeDiff() == 'picked'
              ? colors.pickerPointer
              : routeDiff() == 'dropped'
                ? colors.dropPointer2
                : colors.primary
          }
          forceReset={reset => {
            forceResetLastButton = reset;
          }}
          forceCompleteSwipe={forceComplete => {
            forceCompleteCallback = forceComplete;
          }}
          onSwipeStart={onSwipeStart}
          finishRemainingSwipeAnimationDuration={finishSwipeAnimDuration}
          shouldResetAfterSuccess={false}
          disableActiveOpacity={true}
          onSwipeSuccess={() => {
            handleSwipe(), onSwipeEnd();
          }}
          onSwipeFail={onSwipeEnd}
          railStyles={{
            backgroundColor:
              routeDiff() == 'reached' || routeDiff() == 'picked'
                ? colors.pickerPointer
                : routeDiff() == 'dropped'
                  ? colors.dropPointer2
                  : colors.primary,
            borderWidth: 0,
          }}
          disabled={routeDiff() == 'reached' && !isReached() ? true : false}
          thumbIconBackgroundColor={colors.lightBG}
          height={50}
          containerStyles={{
            paddingVertical: 5,
            paddingHorizontal: 2,
            marginHorizontal: 0,
            borderWidth: 0,
          }}
          thumbIconComponent={() => icons.doubleright()}
          thumbIconStyles={{
            borderWidth: 0,
          }}
          titleStyles={{
            fontSize: 15,
            color: routeDiff() == 'reached' && !isReached() ? colors.text : colors.white,
            includeFontPadding: false,
            fontFamily: fonts.bold,
          }}
          title={
            routeDiff() == 'picked'
              ? 'Picked the Passenger'
              : routeDiff() == 'reached' && !isReached()
                ? `Please reach at location to proceed`
                : routeDiff() == 'reached' && isReached()
                  ? `Reached at ${job_routes[currPoint].purpose}`
                  : routeDiff() == 'heading_toward'
                    ? `Heading toward the ${job_routes[currPoint].purpose}`
                    : routeDiff() == 'dropped'
                      ? 'Dropped the Passenger'
                      : ''
          }
        />
      </View>
    );
  };

  const jobsDetails = () => {
    return (
      <View style={{ flex: 1, paddingBottom: 100 }}>
        {/* <Regular>{showdistance()}</Regular> */}
        <Animated.View style={{ opacity: opacityEffect }}>
          <Title fontFamily="b">
            {job_routes[currPoint]?.purpose == 'pickup'
              ? 'Picking up Passengers'
              : 'Dropping off Passengers'}
          </Title>

          <Regular fontFamily="m">
            {job_routes[currPoint]?.location?.address}
          </Regular>

          {!!job_routes[currPoint]?.passenger_name && (
            <>
              <DoubleTap
                height={25}
                onSingleTap={() => {
                  showInfoToast(
                    '',
                    'Double-tap passenger name to open banner.',
                  );
                }}
                onDoubleTap={() =>
                  navigation.navigate(routes.passengerBanner, {
                    title: job_routes[currPoint].passenger_name,
                    companyInfo: item?.company_info,
                  })
                }>
                <Row alignItems="center" gap={5}>
                  <Title>Passenger:</Title>
                  <Regular>{job_routes[currPoint].passenger_name}</Regular>
                  <IconButton
                    icon={() => icons.fullScreen(colors.white, 15)}
                    color={colors.secondary}
                    size={20}
                  />
                  {/* {icons.fullScreen()} */}
                </Row>
              </DoubleTap>

              {/* <View
                style={[
                  styles.waiting_message_container,
                  {marginTop: 10, backgroundColor: colors.green},
                ]}>
                <Flex
                  style={[
                    styles.waiting_message_content,
                    {backgroundColor: colors.lighGreen},
                  ]}>
                  <Row justifyContent="space-between" alignItems="center">
                    <Regular color={colors.green}>
                      Double-tap passenger name to open banner.
                    </Regular>
                  </Row>
                </Flex>
              </View> */}
            </>
          )}
        </Animated.View>

        {job_routes[currPoint].purpose == 'pickup' && (
          <View>
            {/* {!!job_routes[currPoint].number_of_adults &&
              !!job_routes[currPoint].number_of_children &&
              !job_routes[currPoint].number_of_handbags &&
              !!job_routes[currPoint].number_of_big_bags &&
              !!job_routes[currPoint].number_of_xl_bags &&
              !!job_routes[currPoint].number_of_xl_bags && ( */}

            {/* // )} */}
            <Divider height={1} mb={15} mt={10} />
            <Row>
              <Flex flex={1} style={{ paddingRight: 30 }}>
                {!!job_routes[currPoint].number_of_adults &&
                  !!job_routes[currPoint].number_of_children && (
                    <>
                      <Title style={{ marginBottom: 5 }}>Passengers</Title>
                    </>
                  )}

                {!!job_routes[currPoint].number_of_adults && (
                  <Row alignItems="center" justifyContent="space-between">
                    <Row style={{ paddingBottom: 5 }} alignItems="center">
                      <CircaleIconView
                        icon={() => icons.person(colors.pickerPointer, 11)}
                        color={colors.pickerPointer}
                      />
                      <Regular style={{ marginLeft: 5 }}>Adult</Regular>
                    </Row>
                    <Animated.View style={{ opacity: opacityEffect }}>
                      <Title fontSize={15} fontFamily="S">
                        {job_routes[currPoint].number_of_adults}
                      </Title>
                    </Animated.View>
                  </Row>
                )}

                {!!job_routes[currPoint].number_of_children && (
                  <Row alignItems="center" justifyContent="space-between">
                    <Row>
                      <CircaleIconView
                        icon={() => icons.child(colors.pickerPointer, 11)}
                        color={colors.pickerPointer}
                      />
                      <Regular style={{ marginLeft: 5 }}>Kids</Regular>
                    </Row>
                    <Animated.View style={{ opacity: opacityEffect }}>
                      <Title fontSize={15} fontFamily="S">
                        {job_routes[currPoint].number_of_children}
                      </Title>
                    </Animated.View>
                  </Row>
                )}
              </Flex>

              <Flex flex={1} style={{ paddingRight: 10 }}>
                {!!job_routes[currPoint].number_of_handbags &&
                  !!job_routes[currPoint].number_of_big_bags &&
                  !!job_routes[currPoint].number_of_xl_bags &&
                  !!job_routes[currPoint].number_of_xl_bags && (
                    <Title style={{ marginBottom: 5 }}>Luggags</Title>
                  )}

                {!!job_routes[currPoint].number_of_handbags && (
                  <Row alignItems="center" justifyContent="space-between">
                    <Row style={{ paddingBottom: 5 }}>
                      <CircaleIconView
                        icon={() => icons.handBag(colors.dropPointer, 11)}
                        color={colors.dropPointer}
                      />
                      <Regular style={{ marginLeft: 5 }}>Hand Bags</Regular>
                    </Row>
                    <Animated.View style={{ opacity: opacityEffect }}>
                      <Title fontSize={15} fontFamily="S">
                        {job_routes[currPoint].number_of_handbags}
                      </Title>
                    </Animated.View>
                  </Row>
                )}

                {!!job_routes[currPoint].number_of_big_bags && (
                  <Row alignItems="center" justifyContent="space-between">
                    <Row style={{ paddingBottom: 5 }}>
                      <CircaleIconView
                        icon={() => icons.smLuggage(colors.dropPointer, 11)}
                        color={colors.dropPointer}
                      />
                      <Regular style={{ marginLeft: 5 }}>Large Bags</Regular>
                    </Row>
                    <Animated.View style={{ opacity: opacityEffect }}>
                      <Title fontSize={15} fontFamily="S">
                        {job_routes[currPoint].number_of_big_bags}
                      </Title>
                    </Animated.View>
                  </Row>
                )}

                {!!job_routes[currPoint].number_of_xl_bags && (
                  <Row alignItems="center" justifyContent="space-between">
                    <Row style={{ paddingBottom: 5 }}>
                      <CircaleIconView
                        icon={() => icons.luggage(colors.dropPointer, 11)}
                        color={colors.dropPointer}
                      />
                      <Regular style={{ marginLeft: 5 }}>
                        Extra Large Bags
                      </Regular>
                    </Row>
                    <Animated.View style={{ opacity: opacityEffect }}>
                      <Title fontSize={15} fontFamily="S">
                        {job_routes[currPoint].number_of_xl_bags}
                      </Title>
                    </Animated.View>
                  </Row>
                )}
              </Flex>
            </Row>
          </View>
        )}

        {/*======contacts======*/}
        {job_routes?.[currPoint].purpose === 'pickup' &&
          job_routes?.[currPoint].contact_number !== '' && (
            <>
              <Divider height={1} mb={15} mt={10} />
              <View style={styles.contacts_container}>
                <Title>Contacts</Title>

                <Row gap={50} alignItems="center">
                  <Regular>
                    {item?.job_routes[currPoint].contact_number}
                  </Regular>
                  <Row
                    gap={Platform.OS == 'ios' ? 35 : 25}
                    style={{ flex: 1, marginRight: 2 }}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `sms:${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={styles.social_icon_wrapper}>
                      {icons.chat()}
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `tel:${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={styles.social_icon_wrapper}>
                      {icons.call()}
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `whatsapp://send?text=&phone=${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={styles.social_icon_wrapper}>
                      {icons.whatsap()}
                    </TouchableOpacity>
                  </Row>
                </Row>
              </View>
            </>
          )}

        {!!job_routes[currPoint].note && (
          <>
            <Divider height={1} mb={10} />

            <Animated.View style={{ overflow: 'hidden' }}>
              <Title>Notes</Title>
              <Animated.View style={{ opacity: opacityEffect }}>
                <Description>{job_routes[currPoint].note}</Description>
              </Animated.View>
            </Animated.View>
          </>
        )}

        {distanceToLocationView()}
      </View>
    );
  };

  const waitingTimeView = () => {
    if (user?.company_settings?.waitingTime == 0) return null;
    if (timer == 0) return null;
    return (
      <View style={styles.timer_container}>
        <Flex>
          <Row style={{ gap: 10 }}>
            {icons.deadLine()}
            <Title color={colors.green}>Waiting for client</Title>
          </Row>
        </Flex>
        <Flex>
          <Title color={colors.orange}>
            {/* {dayjs.utc(timer * 1000).format('mm:ss')} */}
            {timer > 0 ? dayjs.utc(timer * 1000).format('mm:ss') : ''}
          </Title>
        </Flex>
      </View>
    );
  };

  const waitingMessageView = () => {
    if (user?.company_settings?.waitingTime == 0) return null;
    // if (timer == 0) return null;
    return (
      <View style={styles.waiting_message_container}>
        <Flex style={styles.waiting_message_content}>
          <Row justifyContent="space-between" alignItems="center">
            <Regular color={colors.orangeLight}>
              {timer == 0
                ? 'No Show option is now available.'
                : 'Passenger No Show option will be available once the timer ends.'}
            </Regular>
            {timer == 0 && (
              <TouchableOpacity
                style={styles.no_show_btn_wrapper}
                onPress={() =>
                  navigation.navigate(routes.jobFinish, {
                    jobId,
                    type: 'cancelJob',
                    lastPickup: lastJobRoute(),
                    // callBack,
                  })
                }>
                <Title fontFamily="S" fontSize={13} color={colors.white}>
                  No Show
                </Title>
              </TouchableOpacity>
            )}
          </Row>
        </Flex>
      </View>
    );
  };

  const distanceToLocationView = () => {
    if (routeDiff() == 'reached' && !isReached() && item?.company_settings?.driver_distance_message) {
      return (
        <View style={styles.distance_container}>
          <Regular color={colors.orangeLight}>
            {item?.company_settings.driver_distance_message
              .replace(/{total_distance}/g, formatDistance(distanceToLocation()))
              .replace(/{radius}/g, item?.company_settings?.radius)
            }
          </Regular>
        </View>
      )
    } else return null;
  }

  const bottoView = () => {
    return (
      <View style={styles.bottom_container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{}}
          scrollEnabled={scrollEnabled}>
          {job_routes[currPoint]?.route_status == 'reached' &&
            job_routes[currPoint]?.purpose == 'pickup' && (
              <>
                {waitingTimeView()}
                {waitingMessageView()}
              </>
            )}

          {jobsDetails()}

        </ScrollView>



        {/* {!loading && swiperBtn()} */}
        {!loading && (
          <FadeInView duration={400}>
            {swiperBtn({
              onSwipeStart: () => setScrollEnabled(false),
              onSwipeEnd: () => setScrollEnabled(true),
            })}
          </FadeInView>

        )}
      </View>
    );
  };
  return (
    <RootView isInBottomTab>
      <MyHeader
        // rightView={() => (
        //   <TouchableOpacity
        //     onPress={() =>
        //       navigation.navigate(routes.jobsDetail, {
        //         type: 'upcoming',
        //         jobId,
        //       })
        //     }>
        //     {icons.details(colors.white)}
        //   </TouchableOpacity>
        // )}
        rightView={() => headerMenu()}
      />
      <View style={{ flex: 1 }}>
        {isObject(item) && (
          <>
            {topView()}
            {bottoView()}
          </>
        )}
        <MyLoader enable={loading} />
      </View>
    </RootView>
  );
};

const styles = StyleSheet.create({
  bottom_container: {
    marginTop: 'auto',
    marginHorizontal: -10,
    paddingHorizontal: 10,
    paddingTop: 10,
    // backgroundColor: colors.white,
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: Platform.OS == 'ios' ? 430 : 350,
    position: 'relative',
  },
  contacts_container: {
    marginBottom: 10,
  },
  distance_container: {
    borderLeftWidth: 3,
    backgroundColor: colors.lightYellow,
    borderLeftColor: colors.yelow,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    // marginBottom: 10,
    marginTop: 10,
  },
  social_icon_wrapper: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35 / 2,
    backgroundColor: colors.white,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  //   map style
  map_container: {
    flex: 1,
    position: 'relative',
  },
  direction_btn_wrapper: {
    position: 'absolute',
    right: -30,
    bottom: -20,
  },

  // timer style
  timer_container: {
    backgroundColor: colors.lighGreen,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  // waiting message style
  waiting_message_container: {
    paddingLeft: 3,
    backgroundColor: colors.yelow,
    borderRadius: 5,
    marginBottom: 10,
  },
  waiting_message_content: {
    padding: 10,
    backgroundColor: '#fff3cd',
    borderRadius: 5,
  },
  no_show_btn_wrapper: {
    width: 80,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.orange,
    // borderWidth: 0.2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
});
export default JobStart;
