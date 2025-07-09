
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../components/RootView'
import { Flex } from '../../UIComponents/FlexViews'
import { Formik, useFormik } from 'formik'
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView'
import { routes } from '../../navigations/routes'
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { colors, fonts, icons } from '../../utils'
import { Heading, Regular } from '../../components/Typography'
import { IconButton, MyButton } from '../../components/Buttons'
import { CODE_VERIFY, EMAIL_VERIFY } from '../../DAL'
import { object, string } from "yup"
import { showErrorToast } from '../../functions/showToast'

const scheme = object().shape({
	code: string().required("Please Enter the OTP")
})

const OTP = ({ navigation, route }) => {
	const { email } = route.params;
	const interval = useRef();
	const [countDown, setCountDown] = useState(30);
	const [loading, setLoading] = useState(false);
	const otpInputRef = useRef(null)

	const { handleSubmit, setFieldValue, setFieldError, errors } = useFormik({
		initialValues: { code: "" },
		validationSchema: scheme,
		onSubmit: async ({ code }) => {
			if (code.length != 6) return setFieldError("code", "Please Enter all 6 digit of otp")
			setLoading(true)
			try {
				const res = await CODE_VERIFY({ data: { verification_code: code, email } })
				if (!!res && res.code == 200) {
					setLoading(false)
					navigation.navigate(routes.resetPassword, { email })
				}
			}
			catch (e) {
				setFieldError("code", "Please enter the correct otp digits");
			}
			finally {
				setLoading(false);
			}
		}
	})



	useEffect(() => {
		interval.current = setInterval(() => {
			setCountDown(countDown - 1);
		}, 1000);

		if (countDown == 0) {
			clearInterval(interval.current);
		}
		return () => clearInterval(interval.current);
	}, [countDown]);

	useEffect(() => {
		const timeout = setTimeout(() => {
			otpInputRef.current.focusField(0);
		}, 300);

		return () => clearTimeout(timeout);
	}, []);


	const topView = () => {
		return (
			<View>
				<View style={{ alignItems: 'center', paddingTop: "15%" }}>
					<Heading fontSize={25} >
						Verify Your Email
					</Heading>
					<Regular color={colors.icon} fontFamily='m' alignItems="center">
						Please Enter  6 digit code we sent to
					</Regular>
					<Regular color={colors.icon} alignItems="center" underlined>
						{email}
					</Regular>
				</View>
			</View>
		)
	}


	const counter = () => {
		const handlePress = async () => {
			setLoading(true)
			setFieldError("code", "")

			try {
				const res = await EMAIL_VERIFY({ data: { email } })
				if (!!res && res.code == 200) {
					setLoading(false)
					setCountDown(30)
				}
			}
			catch (e) {
				console.log(e, 'reset otp')
				showErrorToast({ body: "OTP can't be sent, please try again" })
			}
			finally {
				setLoading(false)
			}

		}

		return (
			<View style={{ marginTop: 40 }}>
				<View style={{ alignItems: "center" }}>
					<Regular color={colors.icon} fontFamily="b">{"Don't receive email?"}</Regular>
					<TouchableOpacity
						onPress={handlePress}
						disabled={countDown != 0}
						hitSlop={{ left: 10, bottom: 10, top: 10, right: 10 }}
						style={[__styles.forgotPasswordView, { marginTop: 5 }]} >
						{countDown != 0 ?
							<Regular color={colors.black} fontFamily="b" style={{ letterSpacing: 0.5 }}> {"Resend Code in " + countDown + "s"} </Regular> :
							<Regular color={colors.secondary} fontFamily="b" style={{ letterSpacing: 0.5 }}> {"Resend Code"} </Regular>
						}
					</TouchableOpacity>
				</View>
			</View >
		)
	}



	const formsView = () => {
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
						ref={otpInputRef}
						pinCount={6}
						placeholderCharacter=""
						placeholderTextColor="#BABABA"
						selectionColor="#353636"
						autoFocusOnLoad={false}
						// code={""}
						codeInputFieldStyle={{
							height: 50,
							width: 50,
							borderRadius: 7,
							backgroundColor: colors.white,
							borderWidth: Platform.OS == "android" ? 0.2 : 0.2,
							borderColor: colors.primary + "99",
							// borderColor: Platform.OS == "ios" ? colors.white + "22" : colors.white + "44",
							color: colors.icon,
							fontSize: 18,
							// fontFamily: fonts.bold
						}}
						// keyboardAppearance="dark"
						onCodeChanged={(code) => {
							setFieldValue("code", code)
						}}
					/>

				</View>

				<Regular align='center' color={colors.tomato} style={{ marginTop: 0 }}>
					{!!errors.code && errors.code}
				</Regular>


				<MyButton
					loading={loading}
					handlePress={handleSubmit}
					title="Verify Code"
					style={{ marginTop: 20, }}
					fontType="bold"
					radius={10}
				/>

			</View>
		)
	}




	return (
		<RootView  backgroundColor={colors.lightBG} statusColor={colors.lightBG} barStyle="dark-content" >
			<Flex flex={1} >
				<MyKeyboardAvoidingView>
					<Flex  >
						<IconButton
							style={{ marginTop: 15 }}
							icon={icons.back}
							handlePress={() => navigation.goBack()}
						/>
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

