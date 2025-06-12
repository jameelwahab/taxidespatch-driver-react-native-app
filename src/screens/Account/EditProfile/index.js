import MyHeader from "../../../components/MyHeader"
import RootView from "../../../components/RootView"
import { Image, TouchableOpacity, View } from "react-native"
import { colors, icons } from "../../../utils"
import { IconButton } from "../../../components/Buttons"
import { useRef, useState } from "react"
import ImageSelector from "../../../components/ImageSelector"
import { MyButton } from "../../../components/Buttons"
import { useFormik } from "formik"
import { formRatioBtn } from "../../../components/Buttons"
import MyCalender from "../../../components/MyCalender"
import MyInputs from "../../../components/MyInputs"
import MyKeyboardAvoidingView from "../../../components/MyKeyboardAvoidingView"
import dayjs from "dayjs"

const EditProfile = ({ navigation }) => {
	const [img, setImg] = useState(undefined)
	const [showCameraModel, setShowCameraModel] = useState(false)
	const ref_calender = useRef(null)

	const { values, handleChange, setFieldValue } = useFormik({
		initialValues: {
			firstName: "John", lastName: "Smith",
			email: "johnsmith@gmail.com",
			contactnumber: "+44 238923411",
			dateofbirth: "10/10/10", address: "Saeed center near jail road"
		}
	})


	const headerView = () => {
		return (
			<View style={{ alignItems: "center", justifyContent: "center", marginTop: 20 }}>
				<View style={{ borderRadius: 100, }}>
					{!!img ?
						<Image source={{ uri: img.uri }} style={{ height: 80, width: 80, borderRadius: 100 }} />
						:
						icons.johnSmith(undefined, 80, 100)
					}
					<IconButton
						handlePress={() => setShowCameraModel(true)}
						icon={() => icons.edit2(undefined, 15)}
						color={colors.lightBG}
						style={{ position: "absolute", right: 0, bottom: 0 }} size={25}
					/>
				</View>
			</View>
		)
	}


	const formsView = () => {
		return (
			<View style={{}}>
				<MyInputs
					label="First Name"
					value={values.firstName}
					placeholder="John"
					handleChange={handleChange('firstName')}
				/>
				<MyInputs
					label="Last Name"
					placeholder="smith"
					value={values.lastName}
					handleChange={handleChange('lastName')}
				/>

				{formRatioBtn({
					title: "Gender",
					list: ["Male", "Female"],
					selected: values.gender,
					handleSelect: (el) => setFieldValue("gender", el),
					style: { marginBottom: -10 }
				})}

				<MyCalender
					ref={ref_calender}
					onDateSelected={(date, type) => setFieldValue("dateofbirth", dayjs(date).format("DD-MM-YYYY"))}
				/>

				<MyInputs
					label="Date of Birth"
					placeholder="10/10/2025"
					value={values.dateofbirth}
					onPress={() => ref_calender.current.openModal(undefined, "birth")}
					rightIcon={() => icons.calendar()}
				/>

				<MyInputs
					label="Contact Number"
					placeholder="0101000661"
					isNumber={true}
					value={values.contactnumber}
					handleChange={handleChange('contactnumber')}
				/>
				<MyInputs
					label="Address"
					placeholder="Some place only you know"
					value={values.address}
					handleChange={handleChange('address')}
				/>

			</View>
		)
	}


	return (
		<RootView>
			<MyHeader title="Edit Profile" />
			<MyKeyboardAvoidingView>
				{headerView()}
				{formsView()}
				<MyButton title="Save" handlePress={() => navigation.goBack()} />
				<ImageSelector
					isVisible={showCameraModel}
					closeModal={() => setShowCameraModel(false)}
					onImagePicked={(res) => setImg(res)}
				/>
			</MyKeyboardAvoidingView>
		</RootView>
	)
}

export default EditProfile
