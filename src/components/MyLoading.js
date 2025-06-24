import { View } from 'react-native';
import React from 'react';
import { colors } from '../utils';
import LottieView from "lottie-react-native";


const MyLoader = ({
	enable = false,
	style = {}
}) => {
	if (enable) {
		return (
			<View
				style={[
					{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 0,
						bottom: 0,
						alignItems: 'center',
						justifyContent: 'center',
						zIndex: 1,
						...style,
					},
				]}>
				<View style={{
					backgroundColor: colors.dropPointer2 + '22',
					borderRadius: 900,
					alignItems: "center", justifyContent: "center"
				}} >
					<LottieView
						source={require("../assets/temp/loader.json")}
						style={{
							height: 40,
							width: 40,
						}}
						autoPlay
						loop
					/>
				</View>
			</View>
		);
	}
};

const SimpleLoader = ({ size = 30, withBackground }) => {
	return (
		<View style={[withBackground ? {
			backgroundColor: colors.secondary,
			borderRadius: 900,
			alignItems: "center", justifyContent: "center"
		} : {}]}>
			<LottieView
				source={require("../assets/temp//loader.json")}
				style={{
					height: size,
					width: size,
				}}
				autoPlay
				loop
			/>
		</View>

	)
}

export default MyLoader;
export { SimpleLoader }
