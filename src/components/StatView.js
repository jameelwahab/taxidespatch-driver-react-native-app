import {View, Text} from 'react-native';
import React from 'react';
import {Regular, Title} from './Typography';
import {colors} from '../utils';

const StatView = ({
  title,
  value,
  borderWidth = 1 / 3,
  view = null,
  uppercase = false,
  style,
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: borderWidth,
        borderBottomColor: colors.primary,
        paddingBottom: 10,
        marginTop: 10,
        ...style,
      }}>
      <View style={{flex: 0.7}}>
        <Regular>{title}</Regular>
      </View>
      <View style={{flex: 1}}>
        {!!view ? (
          view()
        ) : (
          <Title
            fontSize={15}
            fontFamily="S"
            style={[{textTransform: uppercase ? 'uppercase' : 'capitalize'}]}>
            {value}
          </Title>
        )}
      </View>
    </View>
  );
};

export default StatView;
