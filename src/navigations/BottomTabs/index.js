import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { routes } from "../routes"
import Dashboard from "../../screens/Dashboard"

const Bottom = createBottomTabNavigator()

const BottomTabs = () => {
	return (
		<Bottom.Navigator screenOptions={{
			headerShown: false
		}}>
			<Bottom.Screen
				name={routes.dashboardTab} component={Dashboard}
			/>
		</Bottom.Navigator>
	)
}

export default BottomTabs
