import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import { routes } from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"

const Login = ({ navigation }) => {
	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Welcome To Driver App
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your credentials
						</Regular>
					</View>

					<Formik
						initialValues={{ email: "", password: "" }}
						onSubmit={() => navigation.navigate(routes.bottomTab)}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
							<View style={{ marginTop: 10 }}>
								<MyInputs
									label="Email"
									value={values.email}
									handleChange={handleChange('email')}
									placeholder="Johnsmith@gmail.com"
									style={{ width: "100%" }}
								/>

								<MyInputs
									label="Password"
									placeholder="**********"
									value={values?.password}
									handleChange={handleChange("password")}
									onBlur={handleBlur("password")}
									isPassword={true}
								/>
								<Row justifyContent="flex-end">
									<TouchableOpacity
										hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
										onPress={() => navigation.navigate(routes.forgotPass)}
										style={{ marginTop: 10 }}>
										<Regular fontSize={12} fontFamily="s" color={colors.primary} >Forgot Password?</Regular>
									</TouchableOpacity>
								</Row>
								<MyButton
									handlePress={handleSubmit}
									title="LOGIN" style={{ marginTop: 30, }} letterSpacing={3} />
							</View>}
					</Formik>
				</View >
			</MyKeyboardAvoidingView>
		</RootView >
	)
}

const __styles = StyleSheet.create({
	container: {
		// alignItems: 'center',
		// justifyContent: 'center'
	}
})

export default Login

