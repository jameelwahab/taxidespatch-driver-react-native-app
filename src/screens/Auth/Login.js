import { View, StyleSheet, TouchableOpacity } from "react-native"
import RootView from "../../components/RootView"
import { Heading, Regular } from "../../components/Typography"
import { Formik, useFormik } from "formik"
import MyInputs from "../../components/MyInputs"
import { colors } from "../../utils"
import { MyButton } from "../../components/Buttons"
import { Row } from "../../UIComponents/FlexViews"
import { routes } from "../../navigations/routes"
import MyKeyboardAvoidingView from "../../components/MyKeyboardAvoidingView"
import { object, string } from "yup"
import { useEffect, useState } from "react"
import { LOGIN } from "../../DAL"
import { storage } from "../../functions/mmkv"
import { useDispatch } from "react-redux"
import { setToken, setUserAndToken } from "../../redux/reducers/userSlices"

let schemeLogin = object().shape({
	email: string().email("Please type the correct email").required("Please enter your email"),
	password: string().required("Please enter your password"),
})

const Login = ({ navigation }) => {
	const [loading, setLoading] = useState(false)
	const dispatch = useDispatch()

	const { values, handleChange, handleSubmit, handleBlur, errors, touched, setFieldError } = useFormik({
		initialValues: { email: "", password: "" },
		validationSchema: schemeLogin,
		onSubmit: async (val) => {
			setLoading(true)
			try {
				const res = await LOGIN({ data: { email: val.email, password: val.password } });
				if (!!res && res?.code == 200) {
					setLoading(false)
					storage.set("token", res.token)
					dispatch(setUserAndToken({ user: res.user, token: res.token }))
					navigation.navigate(routes.bottomTab)
				}
			}
			catch (e) {
				console.log(e, "login")
			}
			finally {
				setLoading(false)
			}


		}
	})

	useEffect(() => {
		const token = storage.getString("token")
		if (!!token && token != "") {
			dispatch(setToken({ token }))
			navigation.reset({
				index: 0,
				routes: [{ name: routes.bottomTab }],
			})
			// navigation.navigate(routes.bottomTab)
		}
	}, [])


	return (
		<RootView >
			<MyKeyboardAvoidingView>
				<View style={__styles.container}>

					<View style={{ alignItems: 'center', paddingTop: "25%" }}>
						<Heading fontSize={25} >
							Welcome To Driver App
						</Heading>
					</View>



					<View style={{ marginTop: 10 }}>
						<MyInputs
							label="Email"
							value={values.email}
							isEmail={true}
							handleChange={handleChange('email')}
							placeholder="Enter your email"
							style={{ width: "100%" }}
						/>


						{(!!errors.email && touched.email) &&
							<Regular color={colors.tomato}>
								{errors.email}
							</Regular>
						}

						<MyInputs
							label="Password"
							value={values?.password}
							handleChange={handleChange("password")}
							onBlur={handleBlur("password")}
							isPassword={true}
						/>

						{(!!errors.password && touched.password) &&
							<Regular color={colors.tomato}>
								{errors.password}
							</Regular>
						}
						<Row justifyContent="flex-end">
							<TouchableOpacity
								hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
								onPress={() => navigation.navigate(routes.forgotPass)}
								style={{ marginTop: 10 }}>
								<Regular fontSize={12} fontFamily="s" color={colors.primary} >Forgot Password?</Regular>
							</TouchableOpacity>
						</Row>
						<MyButton
							loading={loading}
							handlePress={handleSubmit}
							title="LOGIN" style={{ marginTop: 30, }} letterSpacing={3} />
					</View>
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

