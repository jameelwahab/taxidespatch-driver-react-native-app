import {
  View,
  StyleSheet,
  Pressable,
  Image,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {colors, icons} from '../utils';
import {Description, Heading} from './Typography';

const MyHeader = ({
  title = '',
  subTitle = undefined,
  handleBackPress = undefined,
  hideBackButton = false,
  customBackPress,
  customTitleView,
  showLogo = false,
  showEdit = false,
  showNotificationIcon = false,
  style,
  rightIcon,
  rightIconOnPress,
  rightView,
  redDot = false,
  backgroundColor,
}) => {
  const user = '';
  const unreadCount = 2;
  const S3_URL = '';

  const navigation = useNavigation();

  const onBackButtonPress = () => {
    if (!!customBackPress) {
      customBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        __header.rootView,
        {marginHorizontal: hideBackButton ? 0 : -10},
        style,
      ]}>
      {!hideBackButton && (
        <Pressable
          onPress={() =>
            !!handleBackPress ? handleBackPress() : onBackButtonPress()
          }
          style={__header.leftButtonView}>
          {icons.back(colors.white, 22)}
        </Pressable>
      )}

      <View
        style={[__header.titleView, hideBackButton && {paddingHorizontal: 10}]}>
        {showLogo ? (
          <Image
            source={icons.logo1}
            style={{
              width: 70,
              resizeMode: 'contain',
            }}
          />
        ) : customTitleView ? (
          customTitleView()
        ) : (
          <View>
            <Heading
              style={{textTransform: 'capitalize'}}
              color={colors.white}
              numberOfLines={1}>
              {title}
            </Heading>
            {!!subTitle && (
              <Description style={__header.subTitle}>{subTitle}</Description>
            )}
          </View>
        )}
      </View>

      {showEdit && (
        <View style={__header.RightButtonsView}>
          <TouchableOpacity>{icons.edit(colors.white, 17)}</TouchableOpacity>
        </View>
      )}

      {showNotificationIcon && (
        <TouchableOpacity
          style={__header.RightButtonsView}
          onPress={rightIconOnPress}>
          <View style={{position: 'relative'}}>
            {icons.notification(colors.white, 17)}
            {redDot && <View style={__header.red_dot} />}
          </View>
        </TouchableOpacity>
      )}

      {(!!rightView || !!rightIcon) && (
        <View style={__header.RightButtonsView}>
          {!!rightIcon ? (
            <Pressable
              onPress={rightIconOnPress}
              style={__header.RightButtonView}>
              {rightIcon()}
            </Pressable>
          ) : !!rightView ? (
            <View style={{marginRight: 10}}>{rightView()}</View>
          ) : null}
        </View>
      )}

      {/*		{!hideNotificaitonIcon &&
					<TouchableOpacity
						onPress={() => navigation.navigate(routes.notification)}
						style={__header.RightButtonView}>
						<View>
							{unreadCount > 0 && icons.notification(colors.black2, 22)}
							<View style={__header.red_dot} />
						</View>
						{unreadCount > 0 ?
							<View style={__header.badge}>
								<Text style={__header.badgeText}> {unreadCount > 99 ? "+99" : unreadCount}</Text>
							</View> : null}
					</TouchableOpacity>}*/}
    </View>
  );
};

export default MyHeader;

const __header = StyleSheet.create({
  rootView: {
    zIndex: 1,
    height: Platform.OS == 'ios' ? 40 : 45,
    // marginHorizontal: -10,
    flexDirection: 'row',
    alignItems: 'center',
    // borderBottomWidth: 1,
    // borderColor: colors.icons,
    backgroundColor: colors.primary,
  },
  subTitle: {
    fontSize: 11,
    // color: colors.lightText2,
    // fontFamily: fonts.medium,
    includeFontPadding: false,
  },

  titleView: {
    flex: 1,
  },

  leftButtonView: {
    width: 30,
    height: 50,
    paddingRight: 10,
    marginLeft: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  RightButtonsView: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    // marginRight: 5,
    width: 40,
    height: 40,
  },
  RightButtonView: {
    width: 40,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badge: {
    height: 20,
    // width: 20,
    minWidth: 20,
    paddingHorizontal: 2,
    borderRadius: 20 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.danger,
    position: 'absolute',
    top: -5,
    right: -5,
  },
  badgeText: {
    fontSize: 10,
    // fontFamily: fonts.medium,
    includeFontPadding: false,
    color: colors.white,
  },
  red_dot: {
    width: 6,
    height: 6,
    backgroundColor: colors.danger,
    borderRadius: 50,
    position: 'absolute',
    right: 3,
    top: 0,
    zIndex: 1,
  },
});
