import {RefreshControl} from 'react-native';
import React from 'react';
import {colors} from '../utils';

const MyRefreshControl = ({
  refreshing = false,
  onRefresh = () => {},
  ...props
}) => {
  return (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={[colors.primary]}
      tintColor={colors.primary}
      {...props}
    />
  );
};

export default MyRefreshControl;
