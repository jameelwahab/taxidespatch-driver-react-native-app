import { View, StyleSheet, } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors } from "../../utils"
import { MyButton } from "../../components/Buttons"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { object, string, ref } from "yup"
import { CHANGE_PASSWORD } from "../../DAL"
import { routes } from "../../navigations/routes"

const schema = object().shape({
	password: string()
		.min(5, "Password should be 5 characters long")
		.max(20, "Password should be less then 20 characters")
		.required("Please Enter The Password"),
	confirm_password: string()
		.oneOf([ref('password')], "Password and Confirm are not matching")
		.required("Please Enter The Confirm Password"),
})

const ResetPass = ({ navigation, route }) => {
	const { email } = route.params;
	const { values, handleChange, handleSubmit, handleBlur } = useFormik({
		initialValues: { password: "", confirm_password: "" },
		validationSchema: schema,
		onSubmit: async () => {
			const res = await CHANGE_PASSWORD({ data: { ...val, email } })
			if (!!res && res.code == 200) {
				navigation.navigate(routes.login)
			}
		}
	})
	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Reset your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View>

					<View style={{ marginTop: 10 }}>

						<MyInputs
							label="Password"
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
							value={values?.password}
							handleChange={handleChange("password")}
							onBlur={handleBlur("password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>


						<MyButton
							handlePress={handleSubmit}
							title="Reset"
							style={{ marginTop: 30, }}
							letterSpacing={3} />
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

export default ResetPass
