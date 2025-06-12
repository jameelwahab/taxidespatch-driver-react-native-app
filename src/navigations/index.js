import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { routes } from "./routes"
import BottomTabs from "./BottomTabs"
import { useEffect } from "react"
import { hideSplash } from "react-native-splash-view"
import Login from "../screens/Auth"
import ForgotPass from "../screens/Auth/ForgotPassword"
import OTP from "../screens/Auth/OTP"
import ResetPass from "../screens/Auth/ResetPass"
import EditProfile from "../screens/Account/EditProfile"
import ChangePass from "../screens/Auth/ChangePass"
import WebViewScreen from "../screens/Account/WebView"
import JobDetail from "../screens/Jobs/JobDetail"

const Stack = createNativeStackNavigator()

const AppStack = () => {


	useEffect(() => {
		hideSplash()
	}, [])


	return (
		<Stack.Navigator
			screenOptions={{ headerShown: false }}
		>
			<Stack.Screen name={routes.login} component={Login} />
			<Stack.Screen name={routes.forgotPass} component={ForgotPass} />
			<Stack.Screen name={routes.OTP} component={OTP} />
			<Stack.Screen name={routes.resetPassword} component={ResetPass} />
			<Stack.Screen name={routes.changePass} component={ChangePass} />


			<Stack.Screen name={routes.bottomTab} component={BottomTabs} />

			<Stack.Screen name={routes.editProfile} component={EditProfile} />
			<Stack.Screen name={routes.webView} component={WebViewScreen} />

			<Stack.Screen name={routes.jobsDetail} component={JobDetail} />

		</Stack.Navigator>
	)
}

export default AppStack
