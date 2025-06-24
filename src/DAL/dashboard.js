import invokeApi from "../functions/invokeApi";

export const DASHBOARD_DATA = ({ navigation }) => invokeApi({
	path: "api/init/driver_dashboard",
	method: "GET",
	navigation,
})
