import { View, StyleSheet } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { Formik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { MyButton } from "../../components/Buttons"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"

const ChangePass = ({ navigation }) => {
	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Change your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View>

					<Formik
						initialValues={{ oldPass: "", password: "", confirmPass: "" }}
						onSubmit={() => navigation.goBack()}
					>
						{({ values, handleChange, handleSubmit, handleBlur }) =>
							<View style={{ marginTop: 10 }}>

								<MyInputs
									label="Old Password"
									placeholder="**********"
									value={values?.oldPass}
									handleChange={handleChange("oldPass")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>

								<MyInputs
									label="New Password"
									placeholder="**********"
									value={values?.password}
									handleChange={handleChange("password")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>

								<MyInputs
									label="Confirm Password"
									placeholder="**********"
									value={values?.confirmPass}
									handleChange={handleChange("confirmPass")}
									onBlur={handleBlur("password")}
									style={{ width: "100%" }}
									isPassword={true}
								/>


								<MyButton
									handlePress={handleSubmit}
									title="Submit"
									style={{ marginTop: 30, }}
									letterSpacing={3} />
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

export default ChangePass
