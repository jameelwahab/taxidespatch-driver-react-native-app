import { StyleSheet } from "react-native";
import { colors } from "../../../utils";

export const __styles = StyleSheet.create({
	addView: {
		backgroundColor: colors.secondary,
		borderRadius: 10,
		height: 40,
		alignItems: "center",
		justifyContent: "center",
		flexDirection: "row",
		marginTop: 10
	},

	taskView: {
		// backgroundColor: "#F3DD69",
		backgroundColor: colors.lightBG,
		paddingHorizontal: 10,
		// paddingBottom:5,

		borderRadius: 10,


		// marginTop: 10,
		marginBottom: 10,
		marginTop: 5
	},
	chip: {
		// borderWidth: 1,
		// borderColor: colors.primary,
		alignSelf: "flex-start",
		borderRadius: 30,
		marginRight: 15
		// paddingHorizontal: 10,
		// paddingVertical: 2,
		// backgroundColor: colors.primary

	},

	profile_container: {
		// backgroundColor: "#F3DD69",
		width: "50%",
		backgroundColor: colors.lightBG,
		paddingVertical: 10,
		// marginHorizontal: 10,

		borderRadius: 10,

		// marginTop: 15
		// marginTop: 5
	},
})
