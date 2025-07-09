import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { IconButton, MyButton } from "../../components/Buttons"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { object, string } from "yup"
import { EMAIL_VERIFY } from "../../DAL"
import { routes } from "../../navigations/routes"
import { useState } from "react"

const scheme = object().shape({
	email: string().email("Email address isn't correct").required("Please enter your email address"),
})


const ForgotPass = ({ navigation }) => {
	const [loading, setLoading] = useState(false)

	const { values, handleChange, handleSubmit, errors, touched, setFieldError } = useFormik({
		initialValues: { email: "" },
		validationSchema: scheme,
		onSubmit: async ({ email }) => {
			setLoading(true)
			try {
				const res = await EMAIL_VERIFY({ data: { email } })
				if (!!res && res.code == 200) {
					setLoading(false)
					navigation.navigate(routes.OTP, { email })
				}
			}
			catch (e) {
				setFieldError("email", "Please enter the registered email address")
			}
			finally {
				setLoading(false)
			}
		}
	})

	return (
		<RootView backgroundColor={colors.lightBG} statusColor={colors.lightBG} barStyle="dark-content"  >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<IconButton
						style={{ marginTop: 15 }}
						icon={icons.back}
						handlePress={() => navigation.goBack()}
					/>

					<View style={{ alignItems: 'center', paddingTop: "15%" }}>
						<Heading fontSize={25} >
							Reseting your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m' >
							Please enter your email. So we could verify it.
						</Regular>

					</View>

					<View style={{ marginTop: 10 }}>
						<MyInputs
							label="Email"
							value={values.email}
							handleChange={handleChange('email')}
							placeholder="Johnsmith@gmail.com"
							style={{ width: "100%" }}
							autoFocus={true}
						/>

						{(!!errors.email && touched.email) &&
							<Regular color={colors.tomato}>
								{errors.email}
							</Regular>
						}
						<MyButton
							loading={loading}
							handlePress={handleSubmit}
							title="Verify" style={{ marginTop: 30, }} letterSpacing={3} />
					</View>
				</View >
			</MyKeyboardAvoidingView>
		</RootView >
	)
}

const __styles = StyleSheet.create({
	container: {

	}
})

export default ForgotPass
