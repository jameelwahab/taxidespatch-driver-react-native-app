import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';

const MyKeyboardAvoidingView = ({children, scrollEnabled = false}) => {
  return (
    <KeyboardAwareScrollView
      scrollEnabled={scrollEnabled}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{paddingBottom: 30, flexGrow: 1}}
      showsVerticalScrollIndicator={false}>
      {children}
    </KeyboardAwareScrollView>
  );
};

export default MyKeyboardAvoidingView;
