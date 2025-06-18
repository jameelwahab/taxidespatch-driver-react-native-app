import invokeApi from "../functions/invokeApi";

export const LOGIN = ({ data }) => invokeApi({
	path: "api/app_api/login",
	method: "POST",
	postData: data,
})

export const EMAIL_VERIFY = ({ data }) => invokeApi({
	path: "api/app_api/email_verification",
	method: "POST",
	postData: data,
})

export const CODE_VERIFY = ({ data }) => invokeApi({
	path: "api/app_api/code_verification",
	method: "POST",
	postData: data,
})

export const RESET_PASSWORD = ({ data }) => invokeApi({
	path: "api/app_api/reset_password",
	method: "POST",
	postData: data,
})

export const CHANGE_PASSWORD = ({ token, data }) => invokeApi({
	path: "api/app_api/change_password",
	method: "PUT",
	postData: data,
	headers: {
		"x-sh-auth": token
	}
})

export const LOGOUT = ({ token }) => invokeApi({
	path: "api/app_api/logout",
	headers: {
		"logout_from": "all",
		"x-sh-auth": token
	}
})




