import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Description, Heading, Regular } from "../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import { routes } from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"

const ForgotPass = ({ navigation }) => {
	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Reseting your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m' >
							Please enter your email. So we could verify it.
						</Regular>
					</View>

					<Formik
						initialValues={{ email: "", password: "" }}
						onSubmit={() => navigation.navigate(routes.OTP)}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
							<View style={{ marginTop: 10 }}>
								<MyInputs
									label="Email"
									value={values.email}
									handleChange={handleChange('email')}
									placeholder="Johnsmith@gmail.com"
									style={{ width: "100%" }}
									autoFocus={true}
								/>

								<MyButton
									handlePress={handleSubmit}
									title="Verify" style={{ marginTop: 30, }} letterSpacing={3} />
							</View>}
					</Formik>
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
