import {
  Animated,
  PermissionsAndroid,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useAnimatedValue,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {colors, fonts, icons} from '../../../utils';
import SwipeButton from 'rn-swipe-button';
import {Description, Regular, Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {routes} from '../../../navigations/routes';
import CircaleIconView from '../../../components/CircleIconView';
import {statusColors} from '../../../utils/constant';
import dayjs from 'dayjs';
import {showErrorToast} from '../../../functions/showToast';
import {COMPLETE_JOBS, JOB_DETAILS, JOBS_STATUS} from '../../../DAL';
import MyLoader from '../../../components/MyLoading';
import checkLocation from '../../../functions/checkLocation';
import {isObject} from 'formik';

const JobDetail = ({navigation, route}) => {
  const {jobId} = route.params;
  const [item, setItem] = useState(null);
  const fadeRepeat = useAnimatedValue(0);
  const iconAnimate = useAnimatedValue(0);
  const [reset, setReset] = useState(true);
  const [loader, setLoader] = useState(false);
  const [finishSwipeAnimDuration, setFinishSwipeAnimDuration] = useState(400);
  console.log(jobId, 'jobId');
  let forceResetLastButton = null;
  let forceCompleteCallback = null;

  const getJobDetails = async () => {
    setLoader(true);
    const res = await JOB_DETAILS({jobId, navigation});
    if (res.code == 200) {
      setItem(res.job);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  useEffect(() => {
    getJobDetails();
  }, []);

  const alphabets = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ];

  const forceCompleteButtonCallback = useCallback(() => {
    setFinishSwipeAnimDuration(0);
    forceCompleteCallback();
  }, []);

  const forceResetButtonCallback = useCallback(() => {
    forceResetLastButton?.();
    setInterval(() => setFinishSwipeAnimDuration(400), 1000);
  }, []);

  async function handleSwipe() {
    setReset(false);

    const permission = await checkLocation();

    if (!permission) {
      forceResetButtonCallback();
      setReset(true);
      return;
    }

    const res = await COMPLETE_JOBS({
      navigation,
      data: {
        job_id: item._id,
        job_status: 'live',
      },
    });
    if (!!res && res.code == 200) {
      setReset(true);
      navigation.replace(routes.jobStart, {jobId: jobId});
      setTimeout(() => forceResetButtonCallback(), 500);
    } else {
      showErrorToast({body: 'Error', title: 'Please contact support'});
    }
  }

  const cycleAnimate = () => {
    Animated.sequence([
      Animated.timing(fadeRepeat, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeRepeat, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      cycleAnimate();
    });
  };

  const forwardAnimate = () => {
    Animated.sequence([
      Animated.timing(iconAnimate, {
        toValue: 5,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(iconAnimate, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      forwardAnimate();
    });
  };

  useEffect(() => {
    cycleAnimate();
    forwardAnimate();
  }, []);

  const swipeBtn = () => {
    if (item?.job_status != 'assigned') return null;
    return (
      <View style={{marginTop: 'auto'}}>
        <SwipeButton
          forceReset={reset => {
            forceResetLastButton = reset;
          }}
          forceCompleteSwipe={forceComplete => {
            forceCompleteCallback = forceComplete;
          }}
          shouldResetAfterSuccess={false}
          disableActiveOpacity={true}
          railBackgroundColor={colors.pickerPointer}
          onSwipeSuccess={handleSwipe}
          railStyles={{
            backgroundColor: colors.pickerPointer,
            borderWidth: 0,
          }}
          thumbIconBackgroundColor={colors.lightBG}
          height={50}
          containerStyles={{
            paddingVertical: 5,
            paddingHorizontal: 2,
            marginHorizontal: 0,
            borderWidth: 0,
          }}
          thumbIconComponent={() => (
            <Animated.View style={{transform: [{translateX: iconAnimate}]}}>
              {icons.doubleright(colors.pickerPointer, 17)}
            </Animated.View>
          )}
          thumbIconStyles={{
            borderWidth: 0,
          }}
          titleComponent={() => (
            <Animated.View style={{opacity: fadeRepeat}}>
              <Regular color={colors.white} fontSize={15} fontFamily="b">
                Start the job
              </Regular>
            </Animated.View>
          )}
        />
      </View>
    );
  };

  const jobStatus = () => {
    return (
      <Flex mt={10}>
        <Regular fontSize={12} fontFamily="B">
          {'Status'}
        </Regular>
        <View
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: 8,
            paddingVertical: 1,
            backgroundColor: statusColors[item.job_status]?.bg,
            borderRadius: 10,
          }}>
          <Description
            style={{textTransform: 'capitalize'}}
            fontFamily="B"
            color={statusColors[item.job_status]?.text}>
            {item.job_status}
          </Description>
        </View>
      </Flex>
    );
  };

  const detailView = (icon, title, value, cap) => {
    return (
      <Row marginTop={10} alignItems="center">
        <Flex mt={0} ml={0}>
          <Regular fontSize={12} fontFamily="B">
            {title}
          </Regular>
          <Description
            fontSize={12}
            style={{textTransform: !!cap ? 'capitalize' : 'none'}}>
            {value}
          </Description>
        </Flex>
      </Row>
    );
  };

  const routeView = (i, index) => {
    return (
      <View style={{width: 20, marginRight: 5, alignItems: 'center'}}>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor: index == 0 ? colors.lightBG : colors.icons,
            flex: 1,
          }}
        />
        <View
          style={{
            width: 20,
            height: 20,
            backgroundColor: i?.purpose == 'pickup' ? '#428D4D' : '#D73131',
            borderRadius: 20 / 2,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Regular fontSize={13} color={colors.white} fontFamily="B">
            {alphabets[index]}
          </Regular>
        </View>
        {console.log(item, 'item')}
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor:
              index == item?.job_routes?.length - 1
                ? colors.lightBG
                : colors.icons,
            flex: 1,
          }}
        />
      </View>
    );
  };

  return (
    <RootView>
      <MyHeader title="Job Overview" />

      <Flex flex={1} mt={7}>
        {isObject(item) && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={__styles.taskView}>
              <Title fontSize={20} color={colors.primary}>
                {item.name}
              </Title>
              <Row marginTop={5} alignItems="center">
                <Row alignItems="center">
                  <CircaleIconView
                    icon={() => icons.clock(colors.secondary, 15)}
                    color={colors.secondary}
                    size={15}
                  />
                  <Flex ml={3}>
                    <Regular>
                      {dayjs(item.createdAt).format('ddd, MMM DD YYYY hh:mm A')}
                    </Regular>
                  </Flex>
                </Row>
              </Row>

              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(icons.pound, 'Job Fare (£)', item.job_fare)}
                </Flex>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    'Car Type',
                    item.vehicle_category_info.name,
                    true,
                  )}
                </Flex>
              </Row>
              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    "Driver's Fare (£)",
                    item.driver_fare,
                  )}
                </Flex>
                <Flex flex={1}>{jobStatus()}</Flex>
              </Row>

              {detailView(
                icons.pound,
                'Payment Type',
                item.payment_method,
                true,
              )}
              {detailView(icons.pound, 'Detail', item.description, false)}
            </View>

            <Row marginTop={15} paddingHorizontal={10}>
              <Title color={colors.primary}>{'Routes'}</Title>
            </Row>
            <Flex mt={5}>
              {item.job_routes?.map((item, index) => {
                return (
                  <Row key={index}>
                    {routeView(item, index)}
                    <Flex flex={1}>
                      <Pressable style={[__styles.taskView, {padding: 10}]}>
                        <Row>
                          <Flex flex={3} style={__styles.rightBox}>
                            <Row>
                              <Flex flex={1}>
                                <Title
                                  fontFamily="B"
                                  style={{textTransform: 'capitalize'}}>
                                  {item?.purpose}
                                </Title>
                              </Flex>

                              {item.purpose != 'dropoff' && (
                                <Regular
                                  color={colors.secondary}
                                  fontFamily="B">
                                  {dayjs(item?.date).format('MMM DD YYYY') +
                                    ','}
                                </Regular>
                              )}
                              <Flex ml={5}>
                                <Regular
                                  color={colors.secondary}
                                  fontFamily="B">
                                  {item?.time}
                                </Regular>
                              </Flex>
                            </Row>

                            <Flex mt={2}>
                              <Row>
                                <View style={{marginTop: 2}}>
                                  {icons.location(
                                    item.type != 'drop'
                                      ? colors.pickerPointer
                                      : colors.dropPointer,
                                    14,
                                  )}
                                </View>
                                <Regular fontSize={14} style={{marginLeft: 2}}>
                                  {item.location.address}
                                </Regular>
                              </Row>
                            </Flex>

                            <View style={{marginTop: 3}}>
                              <Row>
                                <Flex flex={1}>
                                  {item.contact_number && (
                                    <Flex mt={2}>
                                      <Row
                                        style={{marginRight: 10}}
                                        alignItems="center">
                                        <CircaleIconView
                                          icon={() =>
                                            icons.phoneFilled(
                                              colors.primary,
                                              10,
                                            )
                                          }
                                          color={colors.primary}
                                          size={18}
                                        />
                                        <Flex ml={3}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item.contact_number}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    </Flex>
                                  )}
                                </Flex>

                                {item.type != 'dropoff' && (
                                  <>
                                    {item?.number_of_adults && (
                                      <Row alignItems="center">
                                        <CircaleIconView
                                          icon={() =>
                                            icons.person(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_adults}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {item?.number_of_handbags && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircaleIconView
                                          icon={() =>
                                            icons.luggage(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_handbags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {item?.number_of_big_bags && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircaleIconView
                                          icon={() =>
                                            icons.handBag(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item.number_of_big_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}
                                  </>
                                )}
                              </Row>
                            </View>

                            {item?.note && (
                              <View style={{marginTop: 3}}>
                                <Regular>
                                  <Regular
                                    fontFamily="B"
                                    color={colors.primary}>
                                    Note:{' '}
                                  </Regular>
                                  {item?.note}
                                </Regular>
                              </View>
                            )}
                          </Flex>
                        </Row>
                      </Pressable>
                    </Flex>
                  </Row>
                );
              })}
            </Flex>
          </ScrollView>
        )}

        <MyLoader enable={loader} />
      </Flex>

      {isObject(item) && swipeBtn()}
      <MyLoader enable={!reset} />
    </RootView>
  );
};

export default JobDetail;

const __styles = StyleSheet.create({
  addView: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 5,
  },

  taskView: {
    // backgroundColor: "#F3DD69",
    backgroundColor: colors.white,
    padding: 10,

    borderRadius: 10,

    // marginTop: 10,
    marginBottom: 10,
    marginTop: 5,
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginRight: 15,
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary
  },

  profile_container: {
    // backgroundColor: "#F3DD69",
    // marginHorizontal: 10,

    backgroundColor: colors.lightBG,
    padding: 10,
    // marginHorizontal: 10,

    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',

    // marginTop: 15
    // marginTop: 5
  },
});
