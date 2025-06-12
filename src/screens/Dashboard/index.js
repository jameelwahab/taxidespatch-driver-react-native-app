import { Regular } from "../../components/Typography"
import RootView from "../../components/RootView"
import { SafeAreaProvider } from "react-native-safe-area-context"
import MyHeader from "../../components/MyHeader"

const Dashboard = () => {
	return (
		<RootView >
			<MyHeader hideBackButton title="Dashboard" style={{ marginHorizontal: -10 }} />
		</RootView>
	)
}

export default Dashboard
