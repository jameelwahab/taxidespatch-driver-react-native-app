import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

export const __styles = StyleSheet.create({
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginRight: 15,
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary
  },

  profile_container: {
    // backgroundColor: "#F3DD69",
    width: '50%',
    backgroundColor: colors.lightBG,
    paddingVertical: 10,
    // marginHorizontal: 10,

    borderRadius: 10,

    // marginTop: 15
    // marginTop: 5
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
});
