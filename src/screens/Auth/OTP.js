import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../components/RootView'
import MyHeader from '../../components/MyHeader'
import { Flex } from '../../UIComponents/FlexViews'
import { Formik } from 'formik'
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView'
import { routes } from '../../navigations/routes'
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { colors, fonts } from '../../utils'
import { Heading, Regular } from '../../components/Typography'
import { MyButton } from '../../components/Buttons'


const OTP = ({ navigation, route }) => {
	const interval = useRef();
	const [countDown, setCountDown] = useState(30);


	useEffect(() => {
		interval.current = setInterval(() => {
			setCountDown(countDown - 1);
		}, 1000);

		if (countDown == 0) {
			clearInterval(interval.current);
		}
		return () => clearInterval(interval.current);
	}, [countDown]);




	const topView = () => {
		return (
			<View>
				<View style={{ alignItems: 'center', paddingTop: "25%" }}>
					<Heading fontSize={25} >
						Reseting your password
					</Heading>
					<Regular color={colors.icon} fontFamily='m' >
						Please enter your email. So we could verify it.
					</Regular>
				</View>
			</View>
		)
	}

	const onSubmit = () => {
		navigation.navigate(routes.resetPassword)
	}

	const counter = () => {

		return (
			<View style={{ marginTop: 40 }}>
				<View style={{ alignItems: "center" }}>
					<Regular color={colors.icon} fontFamily="b">{"Don't receive email?"}</Regular>
					<TouchableOpacity
						onPress={() => setCountDown(30)}
						disabled={countDown != 0}
						hitSlop={{ left: 10, bottom: 10, top: 10, right: 10 }}
						style={[__styles.forgotPasswordView, { marginTop: 5 }]} >
						{countDown != 0 ?
							<Regular color={colors.black} fontFamily="b" style={{ letterSpacing: 0.5 }}> {"Resend Code in " + countDown + "s"} </Regular> :
							<Regular color={colors.black} fontFamily="b" style={{ letterSpacing: 0.5 }}> {"Resend Code"} </Regular>
						}
					</TouchableOpacity>
				</View>
			</View >
		)
	}



	const formsView = () => {
		return (
			<Formik
				initialValues={{ code: "" }}
				onSubmit={onSubmit}
			>
				{({ handleChange, values, handleBlur, handleSubmit, errors, touched, isValidating }) => {
					return (
						<View style={{ marginTop: 20 }}>
							<View style={{}}>
								<OTPInputView
									style={{
										width: '100%',
										height: 50,
										justifyContent: 'center',
										alignSelf: 'center',

									}}
									pinCount={6}
									placeholderCharacter=""
									placeholderTextColor="#BABABA"
									selectionColor="#353636"
									// autoFocusOnLoad={true}
									// code={""}
									codeInputFieldStyle={{
										height: 50,
										width: 50,
										borderRadius: 7,
										backgroundColor: colors.lightBG,
										borderWidth: Platform.OS == "android" ? 0.2 : 0.2,
										borderColor: colors.primary + "99",
										// borderColor: Platform.OS == "ios" ? colors.white + "22" : colors.white + "44",
										color: colors.icon,
										fontSize: 18,
										// fontFamily: fonts.bold
									}}
									// keyboardAppearance="dark"
									onCodeFilled={(code) => {
										console.log("")
									}}
								/>

							</View>



							<MyButton
								handlePress={handleSubmit}
								title="Verify Code"
								style={{ marginTop: 20, }}
								fontType="bold"
								radius={10} />

						</View>
					)
				}}
			</Formik>
		)
	}




	return (
		<RootView style={{}}>
			<Flex flex={1} >
				<MyKeyboardAvoidingView>
					<Flex  >
						{topView()}
						{formsView()}
						{counter()}
					</Flex>

				</MyKeyboardAvoidingView>
			</Flex>
		</RootView >
	)
}

export default OTP

const __styles = StyleSheet.create({
	edit_btn: {
		position: "absolute",
		bottom: 0,
		left: 0,
		backgroundColor: colors.black + "90",
		width: "100%",
		height: "40%",
		alignItems: "center",
		justifyContent: "center",
	},
	text_input_view: {
		borderWidth: 0.1,
		borderColor: colors.black3,
		backgroundColor: colors.black3 + "33",
		height: 40,
		paddingHorizontal: 5,
		// paddingHorizontal: 10,
		// paddingVertical: 7,
		borderRadius: 7,
		fontFamily: fonts.medium,
		color: colors.black,
		flexDirection: "row",
		alignItems: "center"
	},
	text_input: {
		flex: 1,
		paddingLeft: 10,
		fontFamily: fonts.medium,
		color: colors.icon

	},
	forgotPasswordView: {
		marginTop: 10
	},
	eyeButton: {
		height: 40,
		justifyContent: "center",
		alignItems: "flex-end",
		width: 40
	}
})
