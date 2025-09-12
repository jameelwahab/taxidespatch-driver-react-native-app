import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import {colors, fonts} from '../../../utils';
import {Title} from '../../../components/Typography';
import MyHeader from '../../../components/MyHeader';

const {height, width} = Dimensions.get('window');

const PassengerBanner = () => {
  return (
    <RootView backgroundColor={colors.black} paddingHorizontal={0}>
      <MyHeader style={{backgroundColor: '#000', paddingLeft: 10}} />
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>Banner</Text>
        </View>
      </View>
    </RootView>
  );
};

export default PassengerBanner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.white,
    fontSize: height * 0.14, // screen ke hisaab se auto adjust hoga
    fontWeight: 'bold',
    textAlign: 'center',
    transform: [{rotate: '-90deg'}], // vertical rotate
  },
});
