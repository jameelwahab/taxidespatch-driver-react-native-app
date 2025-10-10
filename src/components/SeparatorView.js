import React from 'react';
import {View} from 'react-native';

const SeparatorView = ({height = 1, backgroundColor = '#E0E0E0', mtb}) => {
  return (
    <View
      style={{
        width: '100%',
        height: height,
        backgroundColor: backgroundColor,
        marginVertical: mtb,
      }}
    />
  );
};

export default SeparatorView;
