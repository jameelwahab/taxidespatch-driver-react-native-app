import {View} from 'react-native';
import React from 'react';
import {colors} from '../utils';
import LottieView from 'lottie-react-native';

const MyLoader = ({enable = false, style = {}}) => {
  if (enable) {
    return (
      <View
        style={[
          {
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,

            ...style,
          },
        ]}>
        <View
          style={{
            backgroundColor: colors.white,
            borderRadius: 900,
            alignItems: 'center',
            justifyContent: 'center',
            height: 60,
            width: 60,
            borderRadius: 60 / 2,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}>
          {/* <ActivityIndicator size={"small"} color={colors.white} /> */}
          <LottieView
            source={require('../assets/animation/loader.json')}
            style={{
              height: 80,
              width: 80,
            }}
            autoPlay
            loop
          />
        </View>
        {/* <ActivityIndicator size={'large'} color={colors.primary} /> */}
      </View>
    );
  }
};

const SimpleLoader = ({size = 30, withBackground}) => {
  return (
    <View
      style={[
        withBackground
          ? {
              backgroundColor: colors.secondary,
              borderRadius: 900,
              alignItems: 'center',
              justifyContent: 'center',
            }
          : {},
      ]}>
      <LottieView
        source={require('../assets/animation/loader.json')}
        style={{
          height: size,
          width: size,
        }}
        autoPlay
        loop
      />
    </View>
  );
};

export default MyLoader;
export {SimpleLoader};
