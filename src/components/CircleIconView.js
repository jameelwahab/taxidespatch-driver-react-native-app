import { View } from "react-native"
import { colors } from "../utils"
const CircaleIconView = ({
	icon = () => { },
	color = colors.secondary,
	size = 20,
	style
}) => {
	return (
		<View style={{ backgroundColor: color + "40", borderRadius: 50, width: size, height: size, alignItems: 'center', justifyContent: 'center', ...style }}>
			{icon()}
		</View>
	)
}

export default CircaleIconView
