import invokeApi from "../functions/invokeApi";

export const EARNING_DETAILS = ({ navigation, data }) => invokeApi({
	path: "api/init/driver_earnings",
	method: "POST",
	navigation,
	postData: data
})
