import React, {useRef} from 'react';
import {TouchableOpacity} from 'react-native';

const DoubleTap = ({
  onDoubleTap,
  onSingleTap,
  delay = 300,
  children,
  style,
  height,
}) => {
  const lastTap = useRef(null);

  const handleTap = () => {
    const now = Date.now();
    if (lastTap.current && now - lastTap.current < delay) {
      onDoubleTap && onDoubleTap();
      lastTap.current = null;
    } else {
      lastTap.current = now;
      if (onSingleTap) {
        setTimeout(() => {
          if (lastTap.current) {
            onSingleTap();
            lastTap.current = null;
          }
        }, delay);
      }
    }
  };

  return (
    <TouchableOpacity
      onPress={handleTap}
      style={[
        style,
        {
          height: height,
          justifyContent: 'center',
        },
      ]}
      activeOpacity={0.5}>
      {children}
    </TouchableOpacity>
  );
};

export default DoubleTap;
