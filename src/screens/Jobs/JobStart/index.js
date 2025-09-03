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
} from 'react-native';
import SwipeButton from 'rn-swipe-button';
import {colors, fonts, googleApiKey, icons} from '../../../utils';
import {Description, Regular, Title} from '../../../components/Typography';
import {useCallback, useEffect, useRef, useState} from 'react';
import Divider from '../../../UIComponents/Divider';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {routes} from '../../../navigations/routes';
import CircaleIconView from '../../../components/CircleIconView';
import MyLoader from '../../../components/MyLoading';
import {JOB_DETAILS, JOBS_STATUS} from '../../../DAL';
import {showErrorToast} from '../../../functions/showToast';
import distanceCalculate from '../../../functions/distanceCalculate';
import checkLocation from '../../../functions/checkLocation';
import MapView, {Marker} from 'react-native-maps';
import {useSelector} from 'react-redux';
import {selectCurrLocation} from '../../../redux/reducers/locationSlice';
import {startBackgroundLocationTracking} from '../../../functions/watchPosition';
import {isObject} from 'formik';
import isArray from '../../../functions/isArray';
import {FloatingAction} from 'react-native-floating-action';
import FadeInView from '../../../animation/FadeView';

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

const JobStart = ({navigation, route}) => {
  const {jobId} = route.params;
  const {currLocation} = useSelector(selectCurrLocation);
  const [job_routes, setJobRoutes] = useState([]);
  const [fabVisible, setFabVisible] = useState(false);

  console.log('JOB ROUTES', job_routes);

  const [currPoint, setCurrPoint] = useState(0);
  const opacityEffect = useAnimatedValue(1);
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState(null);
  console.log('JOB', item);

  const [finishSwipeAnimDuration, setFinishSwipeAnimDuration] = useState(400);

  const getJobDetails = async () => {
    setLoading(true);
    const res = await JOB_DETAILS({jobId, navigation});
    if (res.code == 200) {
      setItem(res?.job);
      setJobRoutes(res?.job?.job_routes);

      setLoading(false);
      someCheck();
      if (
        isArray(res?.job?.job_routes) &&
        res?.job?.job_routes[res?.job?.job_routes.length - 1].route_status ==
          'dropped'
      ) {
        navigation.replace(routes.jobFinish, {jobId});
      }
      for (let i = res?.job?.job_routes.length - 1; i >= 0; i--) {
        if (
          res?.job?.job_routes[i].route_status == 'dropped' ||
          res?.job?.job_routes[i].route_status == 'picked' ||
          res?.job?.job_routes[i].location.lng == undefined
        ) {
          setCurrPoint(++i);
          break;
        }
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    getJobDetails();
  }, []);

  const isReached = () => {
    console.log(currLocation, 'Position');
    if (!isObject(currLocation)) return false;
    let distance = distanceCalculate(
      currLocation?.latitude,
      currLocation?.longitude,
      job_routes[currPoint].location.lat,
      job_routes[currPoint].location.lng,
    );

    console.log(distance, 'distance');

    if (distance < 150) {
      return true;
    }
    return true;
  };

  const showdistance = () => {
    if (!isObject(currLocation)) return '';
    let distance = distanceCalculate(
      currLocation?.latitude,
      currLocation?.longitude,
      job_routes[currPoint].location.lat,
      job_routes[currPoint].location.lng,
    );

    return `distance to location: ${distance}`;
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
    console.log('onSuccess');
    const permission = await checkLocation();
    console.log(permission, 'onSuccess');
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

      console.log('RESSS------', res);
      if (!!res && res.code == 200) {
        setLoading(false);
        setJobRoutes(res.job.job_routes);
        if (
          currPoint == job_routes.length - 1 &&
          res.job.job_routes[currPoint].route_status == 'dropped'
        )
          navigation.replace(routes.jobFinish, {jobId});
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
          // body: 'Something went wrong please try again',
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
      job_routes[currPoint].route_status == undefined ||
      job_routes[currPoint].route_status == 'pending'
    )
      return 'heading_toward';
    else if (job_routes[currPoint].route_status == 'heading_toward')
      return 'reached';
    else if (job_routes[currPoint].route_status == 'reached')
      return job_routes[currPoint].purpose == 'pickup' ? 'picked' : 'dropped';
    else if (job_routes[currPoint].route_status == 'picked')
      return 'heading_toward';
  }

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
      <Pressable style={__styles.map_container}>
        <Animated.View
          pointerEvents="none"
          style={{marginHorizontal: -10, flex: 1}}>
          <MapView
            showsUserLocation={true}
            customMapStyle={[
              {
                featureType: 'poi',
                stylers: [{visibility: 'off'}],
              },
            ]}
            //  ref={mapRef}
            style={StyleSheet.absoluteFillObject}
            region={{
              latitude: job_routes[currPoint].location.lat,
              longitude: job_routes[currPoint].location.lng,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}>
            <Marker
              coordinate={{
                latitude: job_routes[currPoint]?.location?.lat,
                longitude: job_routes[currPoint]?.location?.lng,
              }}
            />
          </MapView>
        </Animated.View>
        {/*=======direction button=======*/}

        <View style={__styles.direction_btn_wrapper}>
          <FloatingAction
            actions={actions}
            floatingIcon={icons.direction()}
            color={colors.white}
            onPressItem={handleActionPress}
            showBackground={false}
          />
          <Title
            fontSize={7}
            style={{
              position: 'realtive',
              bottom: 38,
              right: 42,
            }}>
            Direction
          </Title>
        </View>
      </Pressable>
    );
  };

  const swiperBtn = () => {
    return (
      <View
        style={{
          marginTop: 'auto',
          position: 'absolute',
          width: '100%',
          bottom: 20,
          backgroundColor: colors.white,
        }}>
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
          finishRemainingSwipeAnimationDuration={finishSwipeAnimDuration}
          shouldResetAfterSuccess={false}
          disableActiveOpacity={true}
          onSwipeSuccess={handleSwipe}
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
            color: colors.white,
            includeFontPadding: false,
            fontFamily: fonts.bold,
          }}
          title={
            routeDiff() == 'picked'
              ? 'Picked the Passenger'
              : routeDiff() == 'reached' && !isReached()
              ? `Please reach at the ${job_routes[currPoint].purpose} Location`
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
      <View style={{flex: 1, paddingBottom: 100}}>
        <Regular>{showdistance()}</Regular>
        <Animated.View style={{opacity: opacityEffect}}>
          <Title fontFamily="b">
            {job_routes[currPoint].purpose == 'pickup'
              ? 'Picking up Passengers'
              : 'Dropping off Passengers'}
          </Title>
          <Regular fontFamily="m">
            {job_routes[currPoint]?.location?.address}
          </Regular>
        </Animated.View>

        <Divider height={1} mb={15} mt={10} />

        <View>
          <Row>
            <Flex flex={1} style={{paddingRight: 30}}>
              <Title style={{marginBottom: 5}}>Passengers</Title>
              <Row alignItems="center" justifyContent="space-between">
                <Row style={{paddingBottom: 5}} alignItems="center">
                  <CircaleIconView
                    icon={() => icons.person(colors.pickerPointer, 11)}
                    color={colors.pickerPointer}
                  />
                  <Regular style={{marginLeft: 5}}>Adult</Regular>
                </Row>
                <Animated.View style={{opacity: opacityEffect}}>
                  <Title fontSize={15} fontFamily="S">
                    {job_routes[currPoint].number_of_adults}
                  </Title>
                </Animated.View>
              </Row>

              <Row alignItems="center" justifyContent="space-between">
                <Row>
                  <CircaleIconView
                    icon={() => icons.child(colors.pickerPointer, 11)}
                    color={colors.pickerPointer}
                  />
                  <Regular style={{marginLeft: 5}}>Kids</Regular>
                </Row>
                <Animated.View style={{opacity: opacityEffect}}>
                  <Title fontSize={15} fontFamily="S">
                    {job_routes[currPoint].number_of_children}
                  </Title>
                </Animated.View>
              </Row>
            </Flex>

            <Flex flex={1} style={{paddingRight: 30}}>
              <Title style={{marginBottom: 5}}>Luggags</Title>
              <Row alignItems="center" justifyContent="space-between">
                <Row style={{paddingBottom: 5}}>
                  <CircaleIconView
                    icon={() => icons.handBag(colors.dropPointer, 11)}
                    color={colors.dropPointer}
                  />
                  <Regular style={{marginLeft: 5}}>Bags</Regular>
                </Row>
                <Animated.View style={{opacity: opacityEffect}}>
                  <Title fontSize={15} fontFamily="S">
                    {job_routes[currPoint].number_of_handbags}
                  </Title>
                </Animated.View>
              </Row>
              <Row alignItems="center" justifyContent="space-between">
                <Row style={{paddingBottom: 5}}>
                  <CircaleIconView
                    icon={() => icons.luggage(colors.dropPointer, 11)}
                    color={colors.dropPointer}
                  />
                  <Regular style={{marginLeft: 5}}>Heavy Bags</Regular>
                </Row>
                <Animated.View style={{opacity: opacityEffect}}>
                  <Title fontSize={15} fontFamily="S">
                    {job_routes[currPoint].number_of_big_bags}
                  </Title>
                </Animated.View>
              </Row>
            </Flex>
          </Row>
        </View>

        {/*======contacts======*/}
        {job_routes?.[currPoint].purpose === 'pickup' &&
          job_routes?.[currPoint].contact_number !== '' && (
            <>
              <Divider height={1} mb={15} mt={10} />
              <View style={__styles.contacts_container}>
                <Title>Contacts</Title>

                <Row style={{gap: 60}} alignItems="center" marginTop={7}>
                  <Regular>
                    {item?.job_routes[currPoint].contact_number}
                  </Regular>
                  <Row
                    justifyContent="space-between"
                    style={{flex: 1, marginRight: 2}}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `sms:${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={__styles.social_icon_wrapper}>
                      {icons.sms()}
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `tel:${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={__styles.social_icon_wrapper}>
                      {icons.call()}
                    </TouchableOpacity>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() =>
                        Linking.openURL(
                          `whatsapp://send?text=&phone=${item?.job_routes[currPoint].contact_number}`,
                        )
                      }
                      style={__styles.social_icon_wrapper}>
                      {icons.whatsap()}
                    </TouchableOpacity>
                  </Row>
                </Row>
              </View>
            </>
          )}

        {!!job_routes[currPoint].note && (
          <>
            <Divider height={1} mb={15} />

            <Animated.View style={{overflow: 'hidden'}}>
              <Title>Notes</Title>
              <Animated.View style={{opacity: opacityEffect}}>
                <Description>{job_routes[currPoint].note}</Description>
              </Animated.View>
            </Animated.View>
          </>
        )}
      </View>
    );
  };

  const bottoView = () => {
    return (
      <View style={__styles.bottom_container}>
        <ScrollView showsVerticalScrollIndicator={false} style={{}}>
          {jobsDetails()}
        </ScrollView>

        {/* {!loading && swiperBtn()} */}
        {!loading && <FadeInView duration={400}>{swiperBtn()}</FadeInView>}
      </View>
    );
  };
  return (
    <RootView isInBottomTab>
      <MyHeader
        rightView={() => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(routes.jobsDetail, {
                // item: job_routes[currPoint],
                type: 'upcoming',
                jobId,
              })
            }>
            {icons.details(colors.white)}
          </TouchableOpacity>
        )}
        // title="Start Job"
      />
      <View style={{flex: 1}}>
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

const __styles = StyleSheet.create({
  bottom_container: {
    marginTop: 'auto',
    marginHorizontal: -10,
    paddingHorizontal: 10,
    paddingTop: 20,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: 430,
    position: 'relative',
  },
  contacts_container: {
    marginBottom: 20,
  },
  social_icon_wrapper: {
    width: 30,
    height: 30,
    // borderWidth: 1,
    // borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  //   map style
  map_container: {
    flex: 1,
    position: 'relative',
  },
  direction_btn_wrapper: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
});

export default JobStart;
