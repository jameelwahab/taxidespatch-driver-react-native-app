import { StyleSheet, Text } from 'react-native'
import React from 'react'
import { colors } from '../utils'
import { fonts } from '../utils/fonts'


const Heading = ({
	fontSize = 17,
	fontFamily = "B",
	color = colors.primary,
	style,
	children,
	...props }) => {
	return (
		<Text style={[{ fontSize, fontFamily: type[fontFamily], color }, style]}
			{...props}
		>{children}</Text>
	)
}

const Title = ({
	fontSize = 15,
	fontFamily = "B",
	color = colors.primary,
	style,
	children,
	...props }) => {
	return (
		<Text style={[{ fontSize, fontFamily: type[fontFamily], color, includeFontPadding: false }, style]}
			{...props}
		>{children}</Text>
	)
}


const Regular = ({
	fontSize = 13,
	fontFamily = "M",
	color = colors.text,
	style,
	underlined = false,
	align = "left",
	children,
	...props }) => {
	return (
		<Text style={[{ letterSpacing: 0.3, fontSize, fontFamily: type[fontFamily], color, textAlign: align }, underlined ? __styles.underline : underlined, style]}
			{...props}
		>{children}</Text>)
}


const Description = ({
	fontSize = 11,
	fontFamily = "R",
	color = colors.text,
	style,
	align = 'start',
	underlined = false,
	children,
	...props }) => {
	return (
		<Text style={[{ fontSize, fontFamily: type[fontFamily], color, textAlign: align }, underlined ? __styles.underline : underlined, style]}
			{...props}
		>{children}</Text>
	)
}

const Label = ({
	style,
	underlined,
	children,
	align = "start",
	...props }) => {
	return (
		<Text style={[{ fontSize: 14, fontFamily: fonts.bold, textAlign: align }, { marginVertical: 5 }, underlined ? __styles.underline : underlined, style]}
			{...props}
		>{children}</Text>
	)
}



const type = {
	"m": fonts.medium,
	"l": fonts.light,
	"r": fonts.regular,
	"b": fonts.bold,
	"s": fonts.semibold,
	"M": fonts.medium,
	"L": fonts.light,
	"R": fonts.regular,
	"B": fonts.bold,
	"S": fonts.semibold,
}


export {
	Heading,
	Title,
	Regular,
	Description,
	Label
}




const __styles = StyleSheet.create({
	underline: {
		textDecorationLine: "underline",
		fontFamily: fonts.italic
		// fontStyle: "italic"
	}
})
