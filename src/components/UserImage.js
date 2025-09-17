import { View, Text } from 'react-native'
import React from 'react'
import { Regular } from './Typography'
import MyImage from './MyImage'
import { IMG_URL } from '../utils'

const UserImage = ({ url, firstName, lastName, size = 30 }) => {

  if (!!url) {
    return (
      <MyImage
        source={{ uri: !!url?.uri ? url?.uri : IMG_URL + url }}
        style={{ height: size, width: size, }}
        imageStyle={{ borderRadius: size / 2 }}
      />
    )
  } else {
    return (
      <View
        style={{
          height: size,
          width: size,
          borderRadius: size / 2,
          overflow: 'hidden',
          backgroundColor: colors.white + '90',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Regular>
          {firstName ? firstName[0] : ""}{" "}{lastName ? lastName[0] : ""}
        </Regular>
      </View>
    )
  }
}
export default UserImage