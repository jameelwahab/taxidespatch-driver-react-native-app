import { Regular } from "../../components/Typography"
import RootView from "../../components/RootView"
import { SafeAreaProvider } from "react-native-safe-area-context"

const Dashboard = () => {
	return (
		<SafeAreaProvider>
			<RootView>
				<Regular>Hello from Revel</Regular>
			</RootView>
		</SafeAreaProvider>
	)
}

export default Dashboard
