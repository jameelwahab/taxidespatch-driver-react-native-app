
import axios from 'axios';
import { colors, domain } from '../utils';
import { storage } from './mmkv';
import { showErrorToast } from './showToast';
import routes from '../navigations/routes';

const invokeApi = async ({
	path = "",
	method = "GET",
	showConsole = __DEV__,
	postData,
	hasToken = false,
	headers,
	navigation,
	noAlerts = false,
}) => {
	if (hasToken) {
		headers = {
			...headers,
			"x-sh-auth": `${storage.getString("token")}`
		}
	}

	const token = storage.getString("token");

	const reqObj = {
		method,
		url: domain + path,
		headers: {
			...headers,
			"x-sh-auth": token
		}
	}

	let results;

	if (method != 'GET') {
		reqObj.data = postData;
	}

	if (showConsole && __DEV__) {
		console.log(`<===REQUEST-OBJECT===>\t %c${path} \n`, 'background:#FF0; color: #000', reqObj,);
	}

	try {
		results = await axios(reqObj);
		if (showConsole && __DEV__) {
			console.log(`<===Api-Success-Result===>\t %c${path} \n`, 'background:#0F0; color: #000', results);
		}
		return results.data;
	}
	catch (error) {
		if (showConsole && __DEV__) {
			console.log(`<===Api-Error===>\t %c${path} \n`, 'background:#F00; color: #FFF', error?.response?.data?.message);
		}

		if (error.code == 'ERR_NETWORK') {
			if (!noAlerts) {
				showErrorToast({ body: "No Internet Connection", title: "Network Error" });
			}
			return {
				code: 'ERR_NETWORK',
				message: 'No Internet Connection',
			};
		} else if (error?.response?.data?.code === 401 && checkAuth == true && alertShown == false) {
			if (!noAlerts) {
				showErrorToast({ body: "Please login again", title: "Authentication failed" });
			}
			storage.delete("token")
			if (navigation) {
				navigation.reset({
					index: 0,
					routes: [{
						name: routes.login
					}]
				})
			}
		} else {
			if (!noAlerts) {
				if (!!error?.response?.data?.message) {
					showErrorToast({ body: error?.response?.data?.message, title: "Error", bgColor: colors.icon });
				} else {
					showErrorToast({ body: error.message, title: "Error" });
				}
			}
		}

	}
}

export default invokeApi


