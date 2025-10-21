import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import RootView from '../../../components/RootView';
import MyLoader from '../../../components/MyLoading';
import {PAYOUT_DETAIL} from '../../../DAL/payout';
import {useSelector} from 'react-redux';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import {colors, IMG_URL} from '../../../utils';
import dayjs from 'dayjs';
import MyHeader from '../../../components/MyHeader';
import UserImage from '../../../components/UserImage';
import SeparatorView from '../../../components/SeparatorView';
import ImageZoomer from '../../../components/ImageZoomer';
import isArray from '../../../functions/isArray';
import MyImage from '../../../components/MyImage';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';

const PayoutDetail = ({navigation, route}) => {
  const {payoutId} = route?.params;
  const companySettings = useSelector(selectCompanySettings);

  const [payout, setPayout] = useState({});
  const [loading, setLoading] = useState(false);
  const [imageZoomerVisible, setImageZoomerVisible] = useState(false);

  const payoutAmountView = () => {
    return (
      <Flex style={styles.driver_view_container} mt={20}>
        <Title color={colors.icons} fontSize={14}>
          {payout?.payout_id}
        </Title>
        <Flex alignItems="center" mt={15}>
          <Heading fontSize={35}>
            {`${companySettings?.currency == '$' ? '$' : '£'}${
              payout?.amount
            }.00`}
          </Heading>
          <Title color={colors.icons} fontSize={14}>
            {dayjs(payout?.date).format('DD-MM-YYYY')}
          </Title>
        </Flex>
      </Flex>
    );
  };

  const driverView = () => {
    return (
      <Flex mt={20}>
        <Title>Driver Information</Title>
        <Flex style={styles.driver_view_container} mt={5}>
          <Row alignItems="center" gap={10}>
            <Pressable>
              <UserImage
                url={payout?.driver_info?.image}
                firstName={payout?.driver_info?.first_name}
                lastName={payout?.driver_info?.last_name}
                size={35}
              />
            </Pressable>
            <Flex>
              <Regular fontFamily="B" color={colors.primary}>
                {payout?.driver_info?.first_name +
                  ' ' +
                  payout?.driver_info?.last_name}
              </Regular>
              {/* <Row>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  Toyota 2026 Corolla{' '}
                </Description>
                <Description color={colors.black} fontFamily="s" fontSize={10}>
                  (Saloon)
                </Description>
              </Row> */}
              {/* <Flex
                style={styles.external_view_container}
                justifyContent="center"
                alignItems="center"
                mt={3}>
                <Regular
                  fontSize={10}
                  fontFamily="B"
                  color={colors.secondary}
                  style={{textTransform: 'capitalize'}}>
                  {payout?.driver_info?.driver_type}
                </Regular>
              </Flex> */}
            </Flex>
          </Row>
        </Flex>
      </Flex>
    );
  };

  const transactionDetrailView = () => {
    return (
      <Flex mt={20}>
        <Title>Transaction Details</Title>
        <Flex mt={5} style={styles.driver_view_container}>
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Transaction ID:
            </Regular>
            <Regular fontFamily="B">{payout?.payout_id}</Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Payout Date
            </Regular>
            <Regular fontFamily="B">
              {dayjs(payout?.date).format('DD-MM-YYYY')}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Amount
            </Regular>
            <Regular fontFamily="B">
              {`${companySettings.currency == '$' ? '$' : '£'}${
                payout?.amount
              }.00`}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Payment Type
            </Regular>
            <Regular fontFamily="B">
              {payout?.payment_method == 'cash'
                ? 'Cash'
                : payout?.payment_method == 'account'
                ? 'Account'
                : 'Cheque'}
            </Regular>
          </Row>
          <SeparatorView mtb={7} />
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Status
            </Regular>
            <Flex
              style={styles.status_wrapper}
              justifyContent="center"
              alignItems="center">
              <Regular color={colors.green} fontFamily="B">
                Paid
              </Regular>
            </Flex>
          </Row>
        </Flex>
      </Flex>
    );
  };

  const noteView = () => {
    return (
      <Flex mt={20}>
        <Title>Note</Title>
        <Flex style={styles.driver_view_container} mt={5}>
          <Regular>{payout.note}</Regular>
        </Flex>
      </Flex>
    );
  };

  const receiptView = () => {
    return (
      <Flex mt={20}>
        <Title>Receipt</Title>
        <Flex mt={5} style={styles.driver_view_container}>
          <Pressable onPress={() => setImageZoomerVisible(true)}>
            <View style={styles.receipt_container}>
              <MyImage
                source={{uri: IMG_URL + payout.attachments[0]}}
                style={styles.receipt_img}
              />
            </View>
          </Pressable>
        </Flex>
      </Flex>
    );
  };
  const getPayoutDetail = async () => {
    try {
      setLoading(true);
      const res = await PAYOUT_DETAIL({navigation, id: payoutId});
      if (res?.code == 200) {
        setPayout(res?.payout);
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getPayoutDetail();
  }, []);
  return (
    <RootView>
      <MyHeader title="Payout" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}>
        {!loading && (
          <Flex flex={1}>
            {payoutAmountView()}
            {driverView()}
            {transactionDetrailView()}
            {/* {paymentMethodView()} */}
            {!!payout.note && noteView()}
            {isArray(payout?.attachments) && receiptView()}
          </Flex>
        )}
      </ScrollView>
      <ImageZoomer
        visible={imageZoomerVisible}
        url={isArray(payout?.attachments) && payout?.attachments[0]}
        closeModal={() => setImageZoomerVisible(false)}
      />
      <MyLoader enable={loading} />
    </RootView>
  );
};

export default PayoutDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FA',
    // paddingHorizontal: 10,
  },
  driver_view_container: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 10,
    elevation: 0.3,
  },
  driver_profile_img: {
    width: 60,
    height: 60,
    borderRadius: 60 / 2,
  },
  row_gap: {
    gap: 10,
  },
  external_view_container: {
    width: 50,
    height: 20,
    backgroundColor: colors.secondaryLight,
    borderRadius: 50 / 2,
  },
  receipt_container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  receipt_img: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  status_wrapper: {
    width: 40,
    height: 20,
    borderRadius: 8,
    backgroundColor: colors.lighGreen,
  },
});
