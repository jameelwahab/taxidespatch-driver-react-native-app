import {View, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {colors, icons} from '../utils';
import {statusColors} from '../utils/constant';
import {Row, Flex} from '../UIComponents/FlexViews';
import CircaleIconView from '../components/CircleIconView';
import {Regular, Title, Description} from '../components/Typography';
import clipName from '../functions/clipName';
import {routes} from '../navigations/routes';
import dayjs from 'dayjs';
import {selectCompanySettings} from '../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';

const JobView = ({
  item,
  from = undefined,
  hideStatus = false,
  callBack,
  tab,
  timer,
  fromType,
}) => {
  console.log('tab', fromType);
  const navigation = useNavigation();
  const companySettings = useSelector(selectCompanySettings);

  const divider = () => (
    <View
      style={{
        height: '100%',
        width: 1,
        backgroundColor: colors.border,
        opacity: 0.2,
      }}
    />
  );

  function valInArrayAddition(txt) {
    let val = 0;
    for (const v in item.job_routes) {
      val += item.job_routes[v][txt];
    }
    return val;
  }

  function checkValid() {
    if (item.job_routes[item.job_routes.length - 1].route_status == 'dropped') {
      navigation.navigate(routes.jobFinish, {jobId: item._id});
    } else {
      navigation.navigate(routes.jobStart, {jobId: item._id});
    }
  }

  const firstPickup = item?.job_routes.find(x => x?.purpose == 'pickup');

  const waitingTimeView = () => {
    return (
      <View style={style.timer_container}>
        <Flex>
          <Row style={{gap: 10}}>
            {icons.deadLine()}
            <Title color={colors.green}>Waiting for client</Title>
          </Row>
        </Flex>
        <Flex>
          <Title color="#ff9300">
            {dayjs.utc(timer * 1000).format('mm:ss')}
          </Title>
        </Flex>
      </View>
    );
  };

  const paymentPendingView = () => {
    return (
      <Flex mt={15} style={style.pending_payout_view_container}>
        <Flex style={style.pending_payout_view_content}>
          <Regular fontFamily="b">Driver Released Fare</Regular>
          <Regular color={colors.yelow}>Payout Pending</Regular>
        </Flex>
      </Flex>
    );
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        item.job_status == 'live'
          ? checkValid()
          : navigation.navigate(routes.jobsDetail, {
              jobId: item._id,
              goBack: callBack,
              selectedTab: tab,
            })
      }
      style={[
        {
          backgroundColor: colors.white,
          paddingHorizontal: 10,
          paddingBottom: 10,
          borderRadius: 10,
          marginBottom: 10,
        },
        hideStatus && {paddingTop: 0},
      ]}>
      {
        tab == '0' && (
          <Row justifyContent="center">
            <View
              style={{
                backgroundColor: statusColors[item?.job_status].bg,
                width: 100,
                height: 20,
                alignItems: 'center',
                borderBottomEndRadius: 5,
                borderBottomLeftRadius: 5,
              }}>
              <Regular
                color={statusColors[item?.job_status].text}
                style={{textTransform: 'capitalize'}}>
                {item?.job_status === 'waiting'
                  ? 'New Job'
                  : item?.job_status == 'passenger_not_available'
                  ? 'No Show'
                  : item?.job_status}
              </Regular>
            </View>
          </Row>
        )
        // <View style={{height: 10}} />
      }
      {/* {(!!timer || timer > 0) && waitingTimeView()} */}
      {!!item?.name && (
        <Row alignItems="center">
          <View style={{marginLeft: 5}}>
            <Title style={{}}>{item.name}</Title>
          </View>
        </Row>
      )}
      {true && (
        <>
          <View style={{paddingHorizontal: 5, paddingTop: 10}}>
            <View style={{}}>
              <Row
                style={{}}
                alignItems="center"
                justifyContent="space-between">
                <Flex flex={1}>
                  <Regular fontFamily="b">Job Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings?.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item.driver_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>

                {divider()}

                <Flex flex={1} ml={10}>
                  <Regular fontFamily="b">Payment</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => icons.money(colors.primary, 8)}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description
                        fontFamily="s"
                        style={{textTransform: 'capitalize'}}>
                        {item.payment_method}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>

                {divider()}

                <Flex flex={1.3} ml={10}>
                  <Regular fontFamily="b">Contact</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => icons.phoneFilled(colors.primary, 10)}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.job_routes[0]?.contact_number}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>
              </Row>
            </View>

            {/* <Divider height={1} mt={10} mb={10} /> */}

            <View style={{marginTop: 15}}>
              <Row alignItems="center" justifyContent="space-between">
                <Flex flex={1}>
                  <Regular fontFamily="b">Passengers</Regular>
                  <Row marginTop={5}>
                    <Row style={{paddingRight: 15}} alignItems="center">
                      <CircaleIconView
                        icon={() => icons.person(colors.pickerPointer, 8)}
                        color={colors.pickerPointer}
                        size={15}
                      />
                      <Description style={{marginLeft: 5}}>
                        {valInArrayAddition('number_of_adults')}
                      </Description>
                    </Row>

                    <Row alignItems="center">
                      <CircaleIconView
                        icon={() => icons.child(colors.pickerPointer, 10)}
                        color={colors.pickerPointer}
                        size={18}
                      />
                      <Description style={{marginLeft: 5}}>
                        {valInArrayAddition('number_of_children')}
                      </Description>
                    </Row>
                  </Row>
                </Flex>
                {divider()}
                {/* <View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} /> */}

                <Flex flex={1} ml={5}>
                  <Row>
                    <Regular fontFamily="b">Luggages</Regular>
                  </Row>
                  <Row marginTop={5}>
                    <Row style={{paddingRight: 5}}>
                      <CircaleIconView
                        icon={() => icons.handBag(colors.dropPointer, 8)}
                        color={colors.dropPointer}
                        size={15}
                      />
                      <Description style={{marginLeft: 3}}>
                        {valInArrayAddition('number_of_handbags')}
                      </Description>
                    </Row>

                    <Row style={{paddingRight: 5}}>
                      <CircaleIconView
                        icon={() => icons.smLuggage(colors.dropPointer, 8)}
                        color={colors.dropPointer}
                        size={15}
                      />
                      <Description style={{marginLeft: 3}}>
                        {valInArrayAddition('number_of_big_bags')}
                      </Description>
                    </Row>
                    <Row>
                      <CircaleIconView
                        icon={() => icons.luggage(colors.dropPointer, 8)}
                        color={colors.dropPointer}
                        size={15}
                      />
                      <Description style={{marginLeft: 3}}>
                        {valInArrayAddition('number_of_xl_bags')}
                      </Description>
                    </Row>
                  </Row>
                </Flex>

                {divider()}

                <Flex flex={1.3} ml={10}>
                  <Regular fontFamily="b">Scheduled at</Regular>
                  <Row marginTop={5} alignItems="center">
                    {icons.clock(colors.secondary, 12)}
                    {/* <CircaleIconView
                icon={() => icons.clock(colors.secondary, 12)}
                color={colors.secondary}
                size={15}
              /> */}

                    <Description style={{marginLeft: 5}} fontFamily="s">
                      {firstPickup
                        ? dayjs(firstPickup?.date).format('MMM DD,') +
                          ' ' +
                          firstPickup?.time
                        : 'N/A'}
                    </Description>
                  </Row>
                </Flex>
              </Row>
            </View>
            {/* {item?.payment_status == 'paid' &&
            item?.job_status == 'passenger_not_available' && (
              <Flex mt={15} style={style.driver_release_fare_container}>
                <Flex flex={1} style={style.driver_release_fare_content}>
                  <Regular fontFamily="b">Driver Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings?.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_driver_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>
              </Flex>
            )} */}
          </View>
          {item?.payment_status == 'paid' &&
            item?.job_status == 'passenger_not_available' && (
              <Flex mt={15} style={style.driver_release_fare_container}>
                <Flex flex={1} style={style.driver_release_fare_content}>
                  <Regular fontFamily="b">Driver Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings?.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_driver_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>
              </Flex>
            )}
          {item?.payment_status == 'pending' &&
            item?.job_status == 'passenger_not_available' &&
            paymentPendingView()}
        </>
      )}
      {fromType != 'earning' && (
        <View style={{marginTop: 10}}>
          {item.job_routes.map((x, i) => (
            <Row alignItems="center" marginTop={5} key={i}>
              {icons.location(
                x?.purpose == 'pickup' ? '#428D4D' : '#D73131',
                15,
              )}
              <Flex ml={5}>
                <Description
                  fontFamily="s"
                  numberOfLines={1}
                  style={{paddingRight: 20}}>
                  {x?.location?.address}
                </Description>
              </Flex>
            </Row>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );
};

const style = StyleSheet.create({
  // timer style
  timer_container: {
    backgroundColor: '#eaf4e9',
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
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
});
export default JobView;
