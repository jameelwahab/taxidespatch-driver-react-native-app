import { View, StyleSheet } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { Formik, useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors, icons } from "../../utils"
import { IconButton, MyButton } from "../../components/Buttons"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { useEffect, useState } from "react"
import { object, string, ref } from "yup"
import { CHANGE_PASSWORD } from "../../DAL"
import { storage } from "../../functions/mmkv"
import { routes } from "../../navigations/routes"

const scheme = object().shape({
	old_password: string().required(),
	new_password:
		string()
			.notOneOf([ref("old_password")], "New password shouldn't be the same as old one")
			.required(),
	confirm_password: string()
		.oneOf([ref("new_password")], "New password is not the same as confirm Password")
		.required(),
})

const ChangePass = ({ navigation }) => {
	const [loading, setLoading] = useState(false)
	const [user, setUser] = useState({})

	useEffect(() => {
		setUser(JSON.parse(storage.getString("user")))
	}, [])

	const { values, handleChange, handleSubmit, handleBlur, errors, touched } = useFormik({
		initialValues: { old_password: "", new_password: "", confirm_password: "" },
		onSubmit: async () => {
			setLoading(true)
			const res = await CHANGE_PASSWORD({ data: { ...val } })
			if (!!res && res.code == 200) {
				storage.delete("token")
				storage.delete("user")
				setLoading(false)
				navigation.navigate(routes.login)
			}
		},
		validationSchema: scheme,
	})

	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<IconButton
						style={{ marginTop: 15 }}
						icon={icons.back}
						handlePress={() => navigation.goBack()}
					/>
					<View style={{ alignItems: 'center', paddingTop: "15%" }}>
						<Heading fontSize={25} >
							Change your password
						</Heading>
						<Regular color={colors.icon} fontFamily='m'>
							Please enter your new password
						</Regular>
					</View>

					<View style={{ marginTop: 10 }}>

						<MyInputs
							label="Old Password"
							placeholder="**********"
							value={values?.old_password}
							handleChange={handleChange("old_password")}
							onBlur={handleBlur("old_password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>

						{(!!errors.old_password && touched.old_password) &&
							<Regular color={colors.tomato}>
								{errors.old_password}
							</Regular>
						}

						<MyInputs
							label="New Password"
							placeholder="**********"
							value={values?.new_password}
							handleChange={handleChange("new_password")}
							onBlur={handleBlur("new_password")}
							style={{ width: "100%" }}
							isPassword={true}
						/>

						{(!!errors.new_password && touched.new_password) &&
							<Regular color={colors.tomato}>
								{errors.new_password}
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
							title="Submit"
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

export default ChangePass
