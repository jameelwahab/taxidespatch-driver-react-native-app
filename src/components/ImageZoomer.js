import {View, Platform, StyleSheet} from 'react-native';
import React, {useEffect, useState} from 'react';
import {bucketUrl, colors, IMG_URL} from '../utils';
import {Title} from './Typography';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ImageView from 'react-native-image-viewing';

const ImageZoomer = ({
  visible,
  closeModal,
  color = '',
  list,
  index = 0,
  url,
  noUrl = false,
}) => {
  const insets = useSafeAreaInsets();
  const [curIndex, setIndex] = useState(0);
  useEffect(() => {
    setIndex(index);
  }, [index]);

  let images = !!list
    ? list.map(x => ({uri: x?.uri ? x?.uri : IMG_URL + x}))
    : [{uri: noUrl ? url : IMG_URL + url}];

  return (
    <>
      {/* <View style={{marginTop:100}} /> */}
      <ImageView
        images={images}
        keyExtractor={(item, index) => 'zoomImage' + index.toString()}
        backgroundColor={colors.black}
        imageIndex={!!index ? index : 0}
        visible={visible}
        onRequestClose={closeModal}
        presentationStyle="overFullScreen"
        FooterComponent={({imageIndex}) => {
          return (
            <View
              style={{
                position: 'absolute',
                bottom: Platform.OS == 'ios' ? 30 : 10,
                alignItems: 'center',
                left: 0,
                right: 0,
              }}>
              <Title fontSize={18} color={colors.lightBG}>
                {imageIndex + 1 + '/' + images.length}
              </Title>
            </View>
          );
        }}
      />
    </>
  );
};

export default ImageZoomer;

const __styles = StyleSheet.create({
  buttonRootView: {
    top: Platform.OS == 'ios' ? 50 : 45,
    left: 10,
    right: 10,
    // right: Platform.OS == 'ios' ? 10 : 10,
    position: 'absolute',
    zIndex: 999,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  buttonView: {
    height: 30,
    width: 30,
    borderRadius: 30 / 2,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
