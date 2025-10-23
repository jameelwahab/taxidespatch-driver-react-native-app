import {isValidPhoneNumber} from 'libphonenumber-js';
import contriesList from '../assets/data/countryList.json';

const validatePhoneNumber = (phoneNumber, countryDialCode) => {
  let countryCode = contriesList.find(
    item => item?.dial_code == countryDialCode,
  )?.code;
  if (!countryCode) return false;
  return isValidPhoneNumber(countryDialCode + phoneNumber, countryCode);
};

export default validatePhoneNumber;
