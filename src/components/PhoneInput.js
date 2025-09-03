import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Flex} from '../UIComponents/FlexViews';
import countriesList from '../assets/data/countryList.json';
import CountryModal from './CountryModel';
import {Description, Regular, Title} from './Typography';
import {icons, colors, fonts} from '../utils';
import {parsePhoneNumber} from 'libphonenumber-js';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import {getCountry} from 'react-native-localize';

dayjs.extend(utc);
dayjs.extend(timezone);

const PhoneInput = ({
  rightIcon,
  label,
  handleBlur,
  value,
  handleChange,
  showError,
  errorMessage,
  isPassword,
  isEmail,
  placeholder,
  onCountryChange,
  selectCounrtyCode,
  onChange,
  defaultCountryCode,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState(countriesList[0]);
  const [isCountryPickterVisible, setIsCountryPickterVisible] = useState(false);

  const getByCountry = () => {
    let countyCode = getCountry();
    if (!!countyCode) {
      let countryByMoment = countriesList.find(x => x.code == countyCode);
      setCountry(countryByMoment);
      onCountryChange?.(countryByMoment?.dial_code);
    }
  };

  useEffect(() => {
    if (defaultCountryCode) {
      console.log(defaultCountryCode, 'defaultCountryCode');
      let country = countriesList.find(
        country => country.dial_code == defaultCountryCode,
      );
      if (country) {
        setCountry(country);
        onCountryChange?.(country?.dial_code);
      }
    } else if (!!value) {
      try {
        let phone = value;
        if (!phone.includes('+')) {
          phone = '+' + phone;
        }
        let parsed = parsePhoneNumber(phone);
        handleChange(parsed?.nationalNumber);
        let country = countriesList.find(
          country => country.dial_code == '+' + parsed?.countryCallingCode,
        );
        setCountry(country);
        onCountryChange?.(country?.dial_code);
      } catch (e) {}
    } else {
      getByCountry();
    }
  }, [defaultCountryCode]);

  return (
    <>
      <View style={{marginTop: 10}}>
        {label && (
          <Regular fontFamily="B" style={{marginVertical: 5}}>
            {label}
          </Regular>
        )}
        <View style={__styles.text_input_view}>
          <TouchableOpacity
            onPress={() => setIsCountryPickterVisible(true)}
            style={__styles.countryView}>
            <Regular
              type={'M'}>{`${country?.flag} ${country?.dial_code}`}</Regular>
            <View style={{marginLeft: 2}}>{icons.down2(colors.icon, 15)}</View>
          </TouchableOpacity>
          <Flex flex={1}>
            <TextInput
              allowFontScaling={false}
              style={__styles.text_input}
              onBlur={handleBlur}
              value={value}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect={false}
              placeholderTextColor={colors.black3}
              placeholder={'Contact Number'}
              onChangeText={text => handleChange(text)}
              keyboardType={'phone-pad'}
            />
          </Flex>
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
      <CountryModal
        isVisible={isCountryPickterVisible}
        selectCountry={country1 => {
          setCountry(country1);
          onChange?.(country1?.dial_code.replace('+', '') + phoneNumber);
          onCountryChange?.(country1?.dial_code);
        }}
        closeModal={() => setIsCountryPickterVisible(false)}
        showCountryCode
      />
    </>
  );
};

export default PhoneInput;

const __styles = StyleSheet.create({
  text_input_view: {
    borderWidth: Platform.OS == 'android' ? 0.3 : 0.3,
    // borderColor: colors.primary + '99',
    borderColor: colors.separator,
    backgroundColor: colors.inputView,
    height: 45,
    paddingHorizontal: 5,
    // paddingHorizontal: 10,
    // paddingVertical: 7,
    borderRadius: 7,
    fontFamily: fonts.medium,
    color: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_input: {
    flex: 1,
    // paddingLeft: 10,
    fontFamily: fonts.medium,
    color: colors.black2,
  },

  countryView: {
    height: 40,
    width: 90,
    // backgroundColor:"pink",
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    // backgroundColor:"pink"
  },
});
