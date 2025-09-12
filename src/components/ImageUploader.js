import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Description, Regular} from './Typography';
import {Flex, Row} from '../UIComponents/FlexViews';
import {colors, icons, IMG_URL} from '../utils';
import {useEffect, useState} from 'react';
import isArray from '../functions/isArray';
import isObject from '../functions/isObject';
import ImageZoomer from './ImageZoomer';
import MyImage from './MyImage';
import breakReference from '../functions/breakReference';
import ImageSelector from './ImageSelector';

const imageSize = (Dimensions.get('window').width - 70) / 5;
const ImageUploader = ({
  style = undefined,
  label = 'Upload Image',
  multiple = false,
  defaultImg = null,
  onImageSelected,
  showError,
  errorMessage,
}) => {
  const [img, setImg] = useState(defaultImg);
  const [showCameraModel, setShowCameraModel] = useState(false);
  const [selectImg, setSelectImg] = useState({img: [], index: 0});
  console.log(defaultImg, 'defaultImage_____');
  console.log(img, 'img____');

  const closeModal = () => setShowCameraModel(false);

  const removeImage = index => {
    if (img.length == 0) {
      setImg(null);
      onImageSelected?.(null);
    } else {
      img.splice(index, 1);
      setImg([...img]);
      onImageSelected?.([...img]);
    }
  };

  return (
    <View style={[{marginTop: 15}, style]}>
      <Regular fontFamily="B">{label}</Regular>
      <Row flexWrap="wrap">
        {multiple && isArray(img)
          ? img.map((x, i) => (
              <View key={i}>
                {console.log(x, 'x')}
                <TouchableOpacity
                  onPress={() =>
                    setSelectImg({
                      index: i,
                      img: multiple ? img : [{uri: img.uri}],
                    })
                  }
                  style={__styles.selectedImageView}>
                  <MyImage
                    source={{uri: !!x?.uri ? x?.uri : IMG_URL + x}}
                    style={__styles.selectImage}
                  />
                </TouchableOpacity>
                <Pressable
                  hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
                  onPress={() => removeImage(i)}
                  style={__styles.removeImageView}>
                  {icons.cross(colors.white)}
                </Pressable>
              </View>
            ))
          : !!img && (
              <View>
                <TouchableOpacity
                  onPress={() =>
                    setSelectImg({
                      index: 0,
                      img: multiple ? img : [{uri: img.uri}],
                    })
                  }
                  style={__styles.selectedImageView}>
                  <MyImage
                    source={{uri: !!img?.uri ? img?.uri : IMG_URL + img}}
                    style={__styles.selectImage}
                  />
                </TouchableOpacity>
                <Pressable
                  hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
                  onPress={() => {
                    setImg(null);
                    onImageSelected?.(null);
                  }}
                  style={__styles.removeImageView}>
                  {icons.cross(colors.white)}
                </Pressable>
              </View>
            )}
        {(multiple || (!multiple && !isObject(img))) && (
          <TouchableOpacity
            onPress={() => setShowCameraModel(true)}
            style={__styles.selectView}>
            {icons.images(undefined, 18)}
            <Flex mt={6}>
              <Description fontFamily="B">{'Select'}</Description>
            </Flex>
          </TouchableOpacity>
        )}
      </Row>
      {showError && (
        <Description
          fontSize={12}
          style={{marginTop: 3, marginLeft: 3}}
          fontFamily="R"
          color={colors.danger}>
          {errorMessage}
        </Description>
      )}

      <ImageSelector
        multiple={multiple}
        isVisible={showCameraModel}
        closeModal={closeModal}
        onImagePicked={res => {
          let imgs = breakReference(img);
          if (multiple) {
            imgs = !!imgs ? [...imgs, ...res] : res;
          } else {
            imgs = res;
          }
          setImg(imgs);
          onImageSelected?.(imgs);
        }}
      />
      <ImageZoomer
        closeModal={() => setSelectImg({img: [], index: 0})}
        visible={selectImg.img.length > 0}
        list={selectImg.img}
        index={selectImg?.index}
      />
    </View>
  );
};

export default ImageUploader;

const __styles = StyleSheet.create({
  selectView: {
    marginTop: 10,
    borderWidth: 0.2,
    borderColor: colors.primary + '99',
    backgroundColor: colors.white,
    height: imageSize,
    width: imageSize,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeImageView: {
    height: 20,
    width: 20,
    borderRadius: 20 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tomato,
    position: 'absolute',
    right: 2,
    top: 0,
  },
  selectedImageView: {
    borderWidth: 0.2,
    borderColor: colors.primary + '99',
    backgroundColor: colors.primaryLight,
    height: imageSize,
    width: imageSize,
    overflow: 'hidden',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 10,
  },
  selectImage: {height: '100%', width: '100%'},
});
