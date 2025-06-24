import invokeApi from "../functions/invokeApi";

export const UPDATE_THE_DRIVER = ({ data }) => invokeApi({
	path: `api/driver/update_driver_app`,
	method: "PUT",
	postData: data
})

export const DRIVER_DETAIL = ({ navigation }) => invokeApi({
	path: "api/driver/detail_driver_app",
	navigation
})
