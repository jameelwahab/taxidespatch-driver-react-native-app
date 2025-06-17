import { View } from "react-native"
import MyHeader from "../../../components/MyHeader"
import RootView from "../../../components/RootView"
import { routes } from "../../../navigations/routes"
import SwipeButton from 'rn-swipe-button';
import { colors, fonts, icons } from "../../../utils";
import { useFormik } from "formik";
import MyInputs from "../../../components/MyInputs";
import { Description, Title } from "../../../components/Typography";
import ImageUploader from "../../../components/ImageUploader";
import MyKeyboardAvoidingView from "../../../components/MyKeyboardAvoidingView";

const JobFinish = ({ navigation }) => {
	const { handleChange, values } = useFormik({
		initialValues: { summary: "", notes: "" }
	})

	const handleFinnish = () => navigation.navigate(routes.bottomTab);

	const swiperBtn = () => {
		return (
			<View style={{ marginTop: 180 }}>
				<SwipeButton
					railBackgroundColor={colors.secondary}
					shouldResetAfterSuccess={true}
					disableActiveOpacity={true}
					onSwipeSuccess={handleFinnish}
					railStyles={{
						backgroundColor: colors.secondary,
						borderWidth: 0,
					}}
					thumbIconBackgroundColor={colors.lightBG}
					height={50}
					containerStyles={{
						paddingVertical: 5,
						paddingHorizontal: 2,
						marginHorizontal: 0,
						borderWidth: 0,
					}}
					thumbIconComponent={() => icons.doubleright()}
					thumbIconStyles={{
						borderWidth: 0,
					}}
					titleStyles={{
						fontSize: 15,
						color: colors.white,
						includeFontPadding: false,
						fontFamily: fonts.bold
					}}
					title="Finish the job"
				/>
			</View>
		)

	}

	const forms = () => {
		return (
			<View>
				<View style={{ marginTop: 15 }}>
					<Title>Job Feedback</Title>
					<Description>Please give us your feedback how it went with this job. So that we could improve your experience in future.</Description>
				</View>

				<MyInputs
					label="Summary"
					value={values.summary}
					placeholder="Please enter the summary"
					handleChange={handleChange("summary")}
				/>

				<ImageUploader label="Attach Images" multiple style={{ marginVertical: 10 }} />

				<MyInputs
					label="Notes"
					value={values.notes}
					placeholder="Please write down about your experience"
					handleChange={handleChange("notes")}
					multiline={true}
					textAlignVertical={"top"}
					style={{ height: 150, includeFontPadding: false, }}
				/>

			</View>
		)
	}

	return (
		<RootView>
			<MyHeader
				title="Job Finish"
				hideBackButton
				style={{ marginHorizontal: -10 }}
			/>
			<MyKeyboardAvoidingView>
				{forms()}
				{swiperBtn()}
			</MyKeyboardAvoidingView>
		</RootView>
	)
}

export default JobFinish
