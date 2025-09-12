import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import {colors, fonts, icons} from '../../../utils';
import {Flex} from '../../../UIComponents/FlexViews';

const PassengerBanner = ({navigation, route}) => {
  const {title} = route.params;

  return (
    <RootView
      backgroundColor={colors.black}
      paddingHorizontal={0}
      statusColor={colors.black}>
      <Flex flex={1} style={styles.container}>
        <TouchableOpacity
          style={styles.cross_btn_wrapper}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}>
          {icons.cross(colors.white, 20)}
        </TouchableOpacity>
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
    borderColor: colors.white,
    position: 'absolute',
    top: 0,
    left: 5,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.white,
    fontSize: 120,
    fontFamily: fonts.bold,
    textAlign: 'center',
  },
});
