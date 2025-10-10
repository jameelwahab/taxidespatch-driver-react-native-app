import {View, Text} from 'react-native';
import React from 'react';
import {Regular} from './Typography';
import MyImage from './MyImage';
import {colors, IMG_URL} from '../utils';

const UserImage = ({
  url,
  firstName,
  lastName,
  size = 30,
  bgColor = colors.secondary + '50',
}) => {
  console.log(url, 'url_______');
  if (!!url) {
    return (
      <MyImage
        source={{uri: !!url?.uri ? url?.uri : IMG_URL + url}}
        style={{height: size, width: size}}
        imageStyle={{borderRadius: size / 2}}
      />
    );
  } else {
    return (
      <View
        style={{
          height: size,
          width: size,
          borderRadius: size / 2,
          overflow: 'hidden',
          backgroundColor: bgColor,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Regular fontSize={size / 2.5}>
          {(firstName?.charAt(0).toUpperCase() || '') +
            (lastName?.charAt(0).toUpperCase() || '')}
        </Regular>
      </View>
    );
  }
};
export default UserImage;
