import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import {colors, fonts, icons, IMG_URL} from '../../../utils';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {Heading} from '../../../components/Typography';
import MyImage from '../../../components/MyImage';

const PassengerBanner = ({navigation, route}) => {
  const {title, companyInfo} = route.params;

  return (
    <RootView
      backgroundColor={colors.black}
      paddingHorizontal={0}
      statusColor={colors.black}
      barStyle="dark-content">
      <Flex flex={1} style={styles.container}>
        <TouchableOpacity
          style={styles.cross_btn_wrapper}
          activeOpacity={0.7}
          onPress={() => {
            navigation.goBack();
          }}>
          {icons.cross(colors.white, 30)}
        </TouchableOpacity>
        <Row
          alignItems="center"
          justifyContent="center"
          gap={15}
          marginTop={Platform.OS == 'ios' && 25}>
          {!!companyInfo?.logo && (
            <MyImage
              source={{uri: IMG_URL + companyInfo.logo}}
              style={{height: 40, width: 40}}
              imageStyle={{borderRadius: 40 / 2}}
            />
          )}
          <Heading fontSize={30} color={colors.white}>
            {companyInfo.name || ''}
          </Heading>
        </Row>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          }}>
          <Text adjustsFontSizeToFit style={styles.title}>
            {title || ''}
          </Text>
        </View>
      </Flex>
    </RootView>
  );
};

export default PassengerBanner;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.black,
  },
  cross_btn_wrapper: {
    position: 'absolute',
    top: Platform.OS == 'android' ? 5 : 30,
    right: 15,
    zIndex: 100,
  },
  title: {
    color: colors.white,
    fontSize: 100,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
});
