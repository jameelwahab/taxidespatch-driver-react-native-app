import RootView from "../../../components/RootView.js"
import MyHeader from "../../../components/MyHeader.js"
import WebView from "react-native-webview";
import { View } from "react-native"
import { colors } from "../../../utils/colors.js";

const WebViewScreen = ({ navigation, route }) => {
	const { title, data } = route.params

	return (
		<RootView barStyle="dark-content">
			<MyHeader
				title={title || "Web View Screen"}
			/>
			<View style={{ flex: 1 }}>
				<WebView
					style={{ flex: 1, backgroundColor: colors.lightBG }}
					source={{ html: data }}
				/>
			</View>
		</RootView>
	)
}

export default WebViewScreen


