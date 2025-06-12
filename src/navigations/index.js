import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { routes } from "./routes"
import BottomTabs from "./BottomTabs"

const Stack = createNativeStackNavigator()

const AppStack = () => {
	return (
		<Stack.Navigator
			screenOptions={{ headerShown: false }}
		>
			<Stack.Screen name={routes.bottomTab} component={BottomTabs} />
		</Stack.Navigator>
	)
}

export default AppStack
