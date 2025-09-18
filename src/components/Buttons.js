import {
  Text,
  View,
  TouchableOpacity,
  Pressable,
  useAnimatedValue,
  Animated,
  Easing,
  ActivityIndicator,
} from 'react-native';
import {colors, icons} from '../utils';
import {Regular, Title} from './Typography';
import {Row} from '../UIComponents/FlexViews';
import {useEffect} from 'react';

export const MyButton = ({
  fontSize = 15,
  fontType = undefined,
  loading = false,
  style,
  outline = false,
  title = '',
  color = undefined,
  radius = 50,
  letterSpacing = 0,
  customView = undefined,
  handlePress = () => {},
}) => {
  const rotateAnimate = useAnimatedValue(0);

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnimate, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const spin = rotateAnimate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <TouchableOpacity
      disabled={loading}
      onPress={handlePress}
      style={[
        {
          backgroundColor: !outline
            ? !!color
              ? color
              : colors.secondary
            : 'white',
          paddingHorizontal: 10,
          height: 45,
          marginTop: 15,
          borderRadius: radius,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: outline ? 1 : 0,
          opacity: loading ? 0.8 : 1,
          borderColor: colors.black2,
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={colors.white} />
      ) : !!customView ? (
        customView()
      ) : (
        <Title
          fontSize={fontSize}
          type={fontType}
          color={colors.white}
          style={{
            letterSpacing,
          }}>
          {title}
        </Title>
      )}
    </TouchableOpacity>
  );
};

export const IconButton = ({
  icon = undefined,
  disable = false,
  handlePress,
  color = 'white',
  style,
  size = 30,
  radius = 50,
}) => {
  if (icon == undefined) return null;
  return (
    <TouchableOpacity
      disabled={handlePress ? disable : true}
      onPress={handlePress}
      style={{
        borderRadius: radius,
        width: size,
        height: size,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}>
      {icon()}
    </TouchableOpacity>
  );
};

export const IconsBtnWithTitle = ({
  icon = undefined,
  handlePress = () => {},
  color = colors.secondary,
  style,
  title = undefined,
  radius = 12,
}) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      style={{
        borderRadius: radius,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        position: 'absolute',
        bottom: 10,
        right: 10,
        shadowColor: '#000',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 2,

        ...style,
      }}>
      <Row alignItems="center">
        {icon()}
        {!!title && (
          <Regular color={colors.white} fontFamily="b" style={{marginLeft: 5}}>
            {title}
          </Regular>
        )}
      </Row>
    </TouchableOpacity>
  );
};

export const formRatioBtn = ({
  title = 'Form',
  list = ['1', '2', '3'],
  selected = 0,
  handleSelect = () => {},
  style,
}) => {
  return (
    <View style={{paddingTop: 10, ...style}}>
      <Row alignItems="center" justifyContent="space-between">
        <Regular fontFamily="B" style={{marginVertical: 5}} fontSize={14}>
          {title}
        </Regular>
        <View
          style={{
            backgroundColor: colors.white,
            paddingHorizontal: 5,
            paddingVertical: 5,
            borderRadius: 10,
          }}>
          <Row justifyContent="space-between">
            {list.map((el, index) => (
              <Pressable
                onPress={() => handleSelect(el, index)}
                style={{
                  backgroundColor:
                    index == selected ||
                    el.toLowerCase() == selected.toLowerCase()
                      ? colors.primary
                      : colors.white,
                  marginLeft: (index + 1) % 2 == 0 ? 5 : 0,
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  borderRadius: 5,
                }}
                key={index}>
                <Regular
                  color={
                    index == selected ||
                    el.toLowerCase() == selected.toLowerCase()
                      ? colors.white
                      : undefined
                  }>
                  {el}
                </Regular>
              </Pressable>
            ))}
          </Row>
        </View>
      </Row>
    </View>
  );
};
