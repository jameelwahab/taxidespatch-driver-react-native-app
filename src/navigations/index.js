import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { routes } from "./routes"
import BottomTabs from "./BottomTabs"
import { useEffect, useState } from "react"
import { hideSplash } from "react-native-splash-view"
import Login from "../screens/Auth/Login"
import ForgotPass from "../screens/Auth/ForgotPassword"
import OTP from "../screens/Auth/OTP"
import ResetPass from "../screens/Auth/ResetPass"
import EditProfile from "../screens/Account/EditProfile"
import ChangePass from "../screens/Auth/ChangePass"
import WebViewScreen from "../screens/Account/WebView"
import JobDetail from "../screens/Jobs/JobDetail"
import JobStart from "../screens/Jobs/JobStart"
import JobFinish from "../screens/Jobs/JobFinish"
import JobList from "../screens/Jobs/JobList"
import Earnings from "../screens/Account/Earnings"
import EarningFilter from "../screens/Account/EarningFilter"
import InitScreen from "../screens/Init"
import { storage } from "../functions/mmkv"

const Stack = createNativeStackNavigator()

const AppStack = () => {
	let initial = !!storage.getString("token") ? routes.bottomTab : routes.login

	useEffect(() => {
		hideSplash()
	}, [])


	return (
		<Stack.Navigator
			screenOptions={{ headerShown: false }}
			initialRouteName={initial}
		>
			<Stack.Screen name={routes.login} component={Login} />
			<Stack.Screen name={routes.forgotPass} component={ForgotPass} />
			<Stack.Screen name={routes.OTP} component={OTP} />
			<Stack.Screen name={routes.resetPassword} component={ResetPass} />
			<Stack.Screen name={routes.changePass} component={ChangePass} />


			<Stack.Screen name={routes.bottomTab} component={BottomTabs} />

			<Stack.Screen name={routes.editProfile} component={EditProfile} />
			<Stack.Screen name={routes.webView} component={WebViewScreen} />
			<Stack.Screen name={routes.earnings} component={Earnings} />
			<Stack.Screen name={routes.earningFilter} component={EarningFilter} />

			<Stack.Screen name={routes.jobsDetail} component={JobDetail}
				options={{gestureEnabled: false}}
			/>
			<Stack.Screen name={routes.jobStart} component={JobStart} 
			options={{gestureEnabled: false}}
			/>
			<Stack.Screen name={routes.jobFinish} component={JobFinish} />

		</Stack.Navigator>
	)
}

export default AppStack
