import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';
import React from 'react';
import {colors, icons} from '../utils';
import {Regular} from './Typography';

const MyChip = ({title, onPress, isCapitalize = false}) => {
  return (
    <View style={__styles.chipView}>
      <View style={{}}>
        <Regular fontFamily="B" fontSize={12} color={colors.white}>
          {title}
        </Regular>
      </View>
      {!!onPress && (
        <TouchableOpacity
          hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
          onPress={onPress}
          style={__styles.chipBtn}>
          {icons.cross(colors.primary, 15)}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default MyChip;

const __styles = StyleSheet.create({
  chipView: {
    paddingVertical: 5,
    paddingRight: 10,
    paddingLeft: 10,
    backgroundColor: colors.secondary,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    margin: 2,
    maxWidth: Dimensions.get('window').width - 40,
    minHeight: 22,
    alignSelf: 'flex-start',
    // marginLeft: 10
  },
  chipBtn: {
    marginLeft: 5,
    height: 20,
    width: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20 / 2,
    marginRight: -5,
  },
});
