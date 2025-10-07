import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, icons} from '../utils';
import {Flex, Row} from '../UIComponents/FlexViews';
import {Description, Regular} from './Typography';

const MyInputs = ({
  rightIcon,
  label,
  handleBlur,
  value,
  handleChange,
  isPassword,
  isNumber,
  isEmail,
  placeholder,
  onPress,
  style,
  autoFocus = false,
  enabled = true,
  multiline = false,
  textAlignVertical = 'auto',
  showError = false,
  errorMessage = '',
  lableRightView,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const textInputView = () => {
    return (
      <View style={[{marginTop: 10}, style]}>
        {label && (
          // <MyText text={label} color={colors.black} fontSize={12} type="Bold" style={{ marginVertical: 5 }} />}
          <Row alignItems="center">
            <Flex flex={1}>
              <Regular fontFamily="B" style={{marginVertical: 5}}>
                {label}
              </Regular>
            </Flex>
            {lableRightView?.()}
          </Row>
        )}
        <View style={[__styles.text_input_view, style]}>
          <Flex flex={1}>
            <TextInput
              allowFontScaling={false}
              style={__styles.text_input}
              onBlur={handleBlur}
              editable={enabled}
              value={value}
              autoComplete="off"
              cursorColor={colors.primary}
              selectionColor={
                Platform.OS == 'ios' ? colors.primary : colors.primary + '44'
              }
              autoCapitalize={isEmail ? 'none' : 'sentences'}
              autoCorrect={false}
              placeholderTextColor={colors.inputPlaceholder}
              placeholder={placeholder}
              autoFocus={autoFocus}
              onChangeText={handleChange}
              textAlignVertical={textAlignVertical}
              keyboardType={
                isNumber ? 'decimal-pad' : isEmail ? 'email-address' : 'default'
              }
              secureTextEntry={isPassword ? !showPassword : false}
              multiline={multiline}
              render={innerProps => (
                <NativeTextInput
                  {...innerProps}
                  style={[{paddingHorizontal: 12, height: HP('2')}]}
                />
              )}
            />
          </Flex>
          {isPassword ? (
            <TouchableOpacity
              onPress={() => setShowPassword(val => !val)}
              hitSlop={{left: 10, bottom: 10, top: 10, right: 10}}
              style={__styles.eyeButton}>
              {showPassword
                ? icons.eyeOpen(colors.icon, 18)
                : icons.eyeClose(colors.icon, 18)}
            </TouchableOpacity>
          ) : rightIcon ? (
            rightIcon()
          ) : null}
        </View>
        {showError && (
          <Description
            fontSize={12}
            style={{marginTop: 3, marginLeft: 3}}
            fontFamily="R"
            color={colors.danger}>
            {errorMessage}
          </Description>
        )}
      </View>
    );
  };

  if (onPress) {
    return (
      <Pressable onPress={onPress}>
        <View pointerEvents="none">{textInputView()}</View>
      </Pressable>
    );
  } else {
    return <>{textInputView()}</>;
  }
};

export default MyInputs;

const __styles = StyleSheet.create({
  text_input_view: {
    borderWidth: Platform.OS == 'android' ? 0.3 : 0.3,
    // borderColor: colors.primary + '99',
    borderColor: colors.separator,
    backgroundColor: colors.inputView,
    height: 45,
    paddingHorizontal: 10,

    // paddingHorizontal: 10,
    // paddingVertical: 7,
    borderRadius: 10,
    fontFamily: fonts.medium,
    color: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_input: {
    flex: 1,
    paddingLeft: 10,
    fontFamily: fonts.medium,
    color: colors.black,
  },
  forgotPasswordView: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  eyeButton: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: 40,
  },
});
