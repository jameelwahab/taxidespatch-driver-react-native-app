import { parsePhoneNumber } from 'libphonenumber-js/min'
import countriesList from '../assets/data/countryList.json'

const getPhoneNumberAnditsCounrtyCode = (value) => {
	console.log(value, "value")
	let phone = value
	if (!phone.includes("+")) {
		phone = "+" + phone
	}
	let parsed = parsePhoneNumber(phone);
	let country = countriesList.find(country => country.dial_code == "+" + parsed?.countryCallingCode)
	return {
		phone: parsed?.nationalNumber,
		country: country
	}
}

export default getPhoneNumberAnditsCounrtyCode
