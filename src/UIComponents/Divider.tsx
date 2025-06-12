import { View, ViewStyle } from 'react-native';
import React from 'react';
import { colors } from '../utils';


interface DividerProps {
	height?: number;
	bgColor?: string;
	mt?: number;
	mb?: number;
	mh: number;
}
const Divider: React.FC<DividerProps> = ({
	height = 7,
	bgColor = colors.divider,
	mt = 5,
	mb = 5,
	mh = 0,
}) => {
	return (
		<View
			style={[
				{
					height: height,
					backgroundColor: bgColor,
					marginTop: mt,
					marginBottom: mb,
					marginHorizontal: mh,
				} as ViewStyle,
			]}
		/>
	);
};

export default Divider;

