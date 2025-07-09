import { View, StyleSheet, } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { IconButton, MyButton } from "../../components/Buttons"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { object, string, ref } from "yup"
import { CHANGE_PASSWORD, RESET_PASSWORD } from "../../DAL"
import { routes } from "../../navigations/routes"
import { useState } from "react"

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
	const [loading, setLoading] = useState(false)

	const { values, handleChange, handleSubmit, handleBlur, errors, setFieldError, touched } = useFormik({
		initialValues: { password: "", confirm_password: "" },
		validationSchema: schema,
		onSubmit: async (val) => {
			setLoading(true)
			try {
				const res = await RESET_PASSWORD({ data: { ...val, email } })
				if (!!res && res.code == 200) {
					navigation.navigate(routes.login)
				}
			}
			catch (e) {
				console.log(e, "reset password")
			}
			finally {
				setLoading(false)
			}


		}
	})

	return (
		<RootView  backgroundColor={colors.lightBG} statusColor={colors.lightBG} barStyle="dark-content" >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>
					<IconButton
						style={{ marginTop: 15 }}
						icon={icons.back}
						handlePress={() => navigation.goBack()}
					/>

					<View style={{ alignItems: 'center', paddingTop: "15%" }}>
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

						{(!!errors.password && touched.password) &&
							<Regular color={colors.tomato}>
								{errors.password}
							</Regular>
						}

						<MyInputs
							label="Confirm Password"
							placeholder="**********"
							value={values?.confirm_password}
							handleChange={handleChange("confirm_password")}
							onBlur={handleBlur("confirm_password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>

						{(!!errors.confirm_password && touched.confirm_password) &&
							<Regular color={colors.tomato}>
								{errors.confirm_password}
							</Regular>
						}

						<MyButton
							loading={loading}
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
