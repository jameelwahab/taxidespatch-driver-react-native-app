import {View, StatusBar} from 'react-native';
import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors} from '../utils';

const RootView = ({
  children,
  noSafeArea = false,
  noStatusBarHeight = false,
  statusColor = colors.primary,
  backgroundColor = colors.primary,
  barStyle = 'light-content',
  isInBottomTab = false,
  style,
  paddingHorizontal = 10,
}) => {
  const {top, left, right, bottom} = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: backgroundColor,
        flex: 1,
        paddingTop:
          !noStatusBarHeight && noSafeArea
            ? StatusBar.currentHeight
            : undefined,
        ...style,
      }}>
      <StatusBar
        translucent={true}
        backgroundColor={statusColor}
        barStyle={barStyle}
        animated
      />
      {noSafeArea ? (
        children
      ) : (
        <View
          style={{
            flex: 1,
            paddingTop: top,
            paddingLeft: left,
            paddingRight: right,
            paddingBottom: isInBottomTab ? undefined : bottom,
            backgroundColor: backgroundColor,
          }}>
          <View
            style={{
              flex: 1,
              paddingHorizontal: paddingHorizontal,
              backgroundColor: colors.lightBG,
            }}>
            {children}
          </View>
        </View>
      )}
    </View>
  );
};

export default RootView;
