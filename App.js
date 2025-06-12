import { NavigationContainer } from "@react-navigation/native"
import AppStack from "./src/navigations"

const App = () => {
	return (
		<NavigationContainer>
			<AppStack />
		</NavigationContainer>
	)
}

export default App


