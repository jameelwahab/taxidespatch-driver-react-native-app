import React, {useEffect, useRef} from 'react';
import {Animated, View} from 'react-native';

const FadeSlideInView = ({
  children,
  duration = 500,
  style,
  slideFrom = 'bottom',
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current; // Opacity
  const slideAnim = useRef(new Animated.Value(50)).current; // Position offset

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const transformStyle =
    slideFrom === 'bottom'
      ? {transform: [{translateY: slideAnim}]}
      : {transform: [{translateX: slideAnim}]};

  return (
    <Animated.View style={[style, {opacity: fadeAnim}, transformStyle]}>
      {children}
    </Animated.View>
  );
};

export default FadeSlideInView;
