import {
  Alert,
  Animated,
  Dimensions,
  PermissionsAndroid,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  useAnimatedValue,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {colors, fonts, icons, IMG_URL} from '../../../utils';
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
import {ACCEPT_JOB_REQUEST} from '../../../DAL/notificationList';
import MyImage from '../../../components/MyImage';
import isArray from '../../../functions/isArray';
import ImageZoomer from '../../../components/ImageZoomer';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../../redux/reducers/userSlices';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';

const imageSize = (Dimensions.get('window').width - 55) / 4;

const JobDetail = ({navigation, route}) => {
  const {user} = useSelector(selectUser);
  const companySettings = useSelector(selectCompanySettings);
  const dispatch = useDispatch();
  const {jobId, type, goBack, selectedTab} = route.params;
  const [item, setItem] = useState(null);
  const fadeRepeat = useAnimatedValue(0);
  const iconAnimate = useAnimatedValue(0);
  const [reset, setReset] = useState(true);
  const [loader, setLoader] = useState(false);
  const [finishSwipeAnimDuration, setFinishSwipeAnimDuration] = useState(400);
  const [notesEdit, setNotesEdit] = useState(false);
  const [selectedImg, setSelectedImg] = useState({
    isVisible: false,
    img: [],
    index: 0,
  });

  let forceResetLastButton = null;
  let forceCompleteCallback = null;

  const getJobDetails = async () => {
    setLoader(true);
    const res = await JOB_DETAILS({jobId, navigation});
    if (res.code == 200) {
      setItem(res.job);
      timestamp(
        res.job.job_status_updated_date,
        res.job.company_settings.no_show_remarks_time,
      );
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  const callBack = () => {
    getJobDetails();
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
      navigation.replace(routes.jobStart, {jobId: item._id});
      setTimeout(() => forceResetButtonCallback(), 500);
    } else {
      setReset(true);
      showErrorToast({body: res?.message, title: 'Error'});
    }
  }

  const timestamp = (jobCompletedAt, remarksTime) => {
    const updatedAtISO = jobCompletedAt;
    const waitingSeconds = (Number(remarksTime) || 0) * 60;

    if (updatedAtISO && waitingSeconds > 0) {
      const updatedAtMs = new Date(updatedAtISO).getTime();
      const nowMs = Date.now();

      const elapsedSec = Math.floor((nowMs - updatedAtMs) / 1000);

      const remaining = waitingSeconds - elapsedSec;

      if (remaining > 0) {
        setNotesEdit(true);
      } else {
        setNotesEdit(false);
      }
    } else {
      setNotesEdit(false);
    }
  };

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

  //   post request status
  const postRequestStatus = async (jobId, action) => {
    try {
      setLoader(true);
      const res = await ACCEPT_JOB_REQUEST({navigation, jobId, action});
      if (res?.code == 200) {
        if (action == 'accepted') {
          setItem(res?.job);
          return;
        }
        if (goBack && typeof goBack === 'function') {
          goBack(selectedTab);
        }
        navigation.goBack();
      }
    } catch (error) {
      console.log('Post request status error', error);
    } finally {
      setLoader(false);
    }

    if (user?.unread_notifications_count == 1) {
      dispatch(
        setUser({
          ...user,
          unread_notifications_count: 0,
        }),
      );
    } else {
      dispatch(
        setUser({
          ...user,
          unread_notifications_count: user.unread_notifications_count - 1,
        }),
      );
    }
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
            {item?.job_status === 'waiting'
              ? 'New Job'
              : item?.job_status == 'passenger_not_available'
              ? 'No Show'
              : item?.job_status}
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

  //   accept & decline view
  const accept_decline_view = () => {
    return (
      <Row alignItems="center" gap={10} marginTop={15} marginBottom={20}>
        <TouchableOpacity
          style={__styles.notificationbanner_btn_decline}
          onPress={() => {
            requestAcceptDeclineAlert(
              'decline',
              `Are you sure you want to decline the request?`,
            );
          }}>
          <Title color="#FFF">Decline</Title>
        </TouchableOpacity>
        <TouchableOpacity
          style={__styles.notificationbanner_btn_accept}
          onPress={() =>
            requestAcceptDeclineAlert(
              'accepted',
              `Are you sure you want to accept the request?`,
            )
          }>
          <Title color="#FFF">Accept</Title>
        </TouchableOpacity>
      </Row>
    );
  };

  // aler for request accept and decline
  const requestAcceptDeclineAlert = (action, message) => {
    Alert.alert('Alert', message, [
      {text: 'No'},
      {text: 'Yes', onPress: () => postRequestStatus(jobId, action)},
    ]);
  };

  const jobCompletedView = () => {
    return (
      <Flex mt={15}>
        <Row justifyContent="space-between">
          <Title>{"Driver's Remarks"}</Title>

          {item?.job_status == 'passenger_not_available' &&
            notesEdit == true && (
              <TouchableOpacity
                style={__styles.edit_icon_container}
                onPress={() =>
                  navigation.navigate(routes.editDriverRemarks, {
                    job: item,
                    callBack,
                  })
                }>
                {icons.edit2(colors.icons, 16)}
              </TouchableOpacity>
            )}
        </Row>
        <View style={__styles.deiver_remarks_container}>
          <Title fontSize={12} fontFamily="B" marginTop={10}>
            {'Notes'}
          </Title>
          <Description>{item?.feedback?.note}</Description>
          {isArray(item?.feedback?.images) && (
            <Flex>
              <Title fontSize={12} fontFamily="B" marginTop={10}>
                {'Attachments'}
              </Title>
              <Row marginTop={5} flexWrap="wrap">
                {item?.feedback?.images.map((img, index) => (
                  <Pressable
                    key={index}
                    onPress={() =>
                      setSelectedImg({
                        isVisible: true,
                        img: item?.feedback?.images,
                        index,
                      })
                    }
                    style={{
                      height: imageSize,
                      width: imageSize,
                      borderRadius: 10,
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: colors.primary + 22,
                      marginRight: (index + 1) % 4 == 0 ? 0 : 5,
                      marginTop: 5,
                    }}>
                    <MyImage
                      key={index}
                      source={{uri: IMG_URL + img}}
                      style={{width: '100%', height: '100%'}}
                    />
                  </Pressable>
                ))}
              </Row>
            </Flex>
          )}
        </View>
      </Flex>
    );
  };

  const paymentPendingView = () => {
    return (
      <Flex mt={15} style={__styles.pending_payout_view_container}>
        <Flex style={__styles.pending_payout_view_content}>
          <Regular fontFamily="b">Driver Released Fare</Regular>
          <Regular color={colors.yelow}>Payout pending</Regular>
        </Flex>
      </Flex>
    );
  };

  return (
    <RootView>
      <MyHeader title="Job Overview" />

      <Flex flex={1} mt={7}>
        {isObject(item) && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={__styles.taskView}>
              {!!item?.name && (
                <Title fontSize={20} color={colors.primary}>
                  {item.name}
                </Title>
              )}
              <Row marginTop={5} alignItems="center">
                <Row alignItems="center">
                  <CircaleIconView
                    icon={() => icons.clock(colors.secondary, 15)}
                    color={colors.secondary}
                    size={15}
                  />
                  <Flex ml={3}>
                    <Regular>
                      {dayjs(
                        item?.job_routes.find(x => x?.purpose == 'pickup')
                          ?.date,
                      ).format('MMM DD, YYYY') +
                        ' ' +
                        item?.job_routes.find(x => x?.purpose == 'pickup')
                          ?.time}
                    </Regular>
                  </Flex>
                </Row>
              </Row>

              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    `Job Fare (${
                      companySettings?.currency == '$' ? '$' : '£'
                    })`,
                    item.job_fare,
                  )}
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
                    `Driver's Fare (${
                      companySettings?.currency == '$' ? '$' : '£'
                    })`,
                    item.driver_fare,
                  )}
                </Flex>
                <Flex flex={1}>{jobStatus()}</Flex>
              </Row>
              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    'Payment',
                    item.payment_method,
                    true,
                  )}
                </Flex>
                {/* {item?.payment_status == 'paid' &&
                  item?.job_status == 'passenger_not_available' && (
                    <Flex flex={1}>
                      {detailView(
                        icons.payout,
                        `Driver Released Fare (${
                          companySettings?.currency == '$' ? '$' : '£'
                        })`,
                        item?.no_show_driver_fare,
                      )}
                    </Flex>
                  )} */}
              </Row>
              {item?.payment_status == 'paid' &&
                item?.job_status == 'passenger_not_available' && (
                  <Flex flex={1}>
                    <Flex
                      mt={15}
                      style={__styles.driver_release_fare_container}>
                      <Flex
                        flex={1}
                        style={__styles.driver_release_fare_content}>
                        <Regular fontFamily="b">
                          Driver Released Fare (
                          {companySettings?.currency == '$' ? '$' : '£'})
                        </Regular>
                        <Row marginTop={5} alignItems="center">
                          <Flex ml={3}>
                            <Description fontFamily="s">
                              {item?.no_show_driver_fare}
                            </Description>
                          </Flex>
                        </Row>
                      </Flex>
                    </Flex>
                  </Flex>
                )}
              {item?.payment_status == 'pending' &&
                item?.job_status == 'passenger_not_available' &&
                paymentPendingView()}

              {!!item?.description &&
                detailView(icons.pound, 'Detail', item.description, false)}
              {/* {item?.payment_status == 'pending' &&
                item?.job_status == 'passenger_not_available' &&
                paymentPendingView()} */}
            </View>
            {(item?.job_status == 'completed' ||
              item?.job_status == 'passenger_not_available') &&
              (!!item?.feedback?.note || isArray(item?.feedback?.images)) &&
              jobCompletedView()}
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
                                <Regular
                                  fontSize={14}
                                  style={{paddingRight: 5}}>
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
                                    {!!item?.number_of_adults && (
                                      <Row
                                        alignItems="center"
                                        style={{marginLeft: 5}}>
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

                                    {!!item?.number_of_children && (
                                      <Row
                                        alignItems="center"
                                        style={{marginLeft: 5}}>
                                        <CircaleIconView
                                          icon={() =>
                                            icons.child(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_children}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_handbags && (
                                      <Row
                                        style={{marginLeft: 5}}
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
                                            {item?.number_of_handbags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_big_bags && (
                                      <Row
                                        style={{marginLeft: 5}}
                                        alignItems="center">
                                        <CircaleIconView
                                          icon={() =>
                                            icons.smLuggage(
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

                                    {!!item?.number_of_xl_bags && (
                                      <Row
                                        style={{marginLeft: 5}}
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
                                            {item.number_of_xl_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}
                                  </>
                                )}
                              </Row>
                            </View>

                            {!!item?.note && (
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
              {item.job_status == 'waiting' && accept_decline_view()}
            </Flex>
          </ScrollView>
        )}

        <MyLoader enable={loader} />
      </Flex>

      {isObject(item) && swipeBtn()}
      <MyLoader enable={!reset} />
      <ImageZoomer
        visible={selectedImg.isVisible}
        list={selectedImg.img}
        closeModal={() => setSelectedImg({isVisible: false, img: []})}
      />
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

  //   accept & decline style
  notificationbanner_btn_decline: {
    flex: 1,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 0.3,
    borderColor: 'silver',
    backgroundColor: colors.tomato,
  },
  notificationbanner_btn_accept: {
    flex: 1,
    backgroundColor: '#04A96D',
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  deiver_remarks_container: {
    backgroundColor: colors.white,
    padding: 5,
    marginTop: 10,
    borderRadius: 5,
  },
  edit_icon_container: {
    width: 30,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pending_payout_view_container: {
    paddingLeft: 3,
    backgroundColor: colors.yelow,
    borderRadius: 5,
  },
  pending_payout_view_content: {
    padding: 10,
    backgroundColor: '#fff3cd',
    borderRadius: 5,
  },
  driver_release_fare_container: {
    paddingLeft: 3,
    backgroundColor: colors.green,
    borderRadius: 5,
    marginHorizontal: 0,
  },
  driver_release_fare_content: {
    padding: 8,
    backgroundColor: colors.lighGreen,
    borderRadius: 4,
  },
});
