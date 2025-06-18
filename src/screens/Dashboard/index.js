import { Description, Heading, Regular, Title } from "../../components/Typography"
import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { FlatList, View, StyleSheet, Pressable, Image, TouchableOpacity, TextInputBase, Linking } from "react-native"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { colors, icons } from "../../utils"
import { routes } from "../../navigations/routes"
import clipName from "../../functions/clipName"
import CircaleIconView from "../../components/CircleIconView"
import { statusColors } from "../../utils/constant"
import Divider from "../../UIComponents/Divider"
import JobView from "../../MajorComponents/JobView"

const Dashboard = ({ navigation }) => {


	const statsView = () => {
		return (
			<View style={{ paddingBottom: 10, marginTop: 20 }}>
				<Row alignItems="center" justifyContent="space-between">

					<View style={{ flex: 1, backgroundColor: colors.white, borderRadius: 10, padding: 10, }}>
						<Title color={colors.primary}>Earnings</Title>
						<Row alignItems="center" style={{}}>
							{/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
							<CircaleIconView
								icon={() => icons.pound(colors.primary, 18)}
								color={colors.secondary}
								size={30}
							/>
							{/* {icons.pound(colors.black, 25)} */}
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>18.9k</Heading>
						</Row>


						<View style={{ backgroundColor: colors.white, alignItems: "flex-end", marginTop: 5 }}>
							<Description color={colors.secondary} >Since last month</Description>
						</View>
					</View>

					<View style={{ flex: 1, marginLeft: 10, backgroundColor: colors.white, borderRadius: 10, padding: 10, }}>
						<Title color={colors.primary}>Jobs</Title>
						<Row alignItems="center" style={{}}>
							{/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
							<CircaleIconView
								icon={() => icons.job(colors.primary, 18)}
								color={colors.secondary}
								size={30}
							/>
							{/* {icons.pound(colors.black, 25)} */}
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>20</Heading>
						</Row>


						<View style={{ backgroundColor: colors.white, alignItems: "flex-end", marginTop: 5 }}>
							<Description color={colors.secondary} >This month</Description>
						</View>
					</View>

					{/* <View style={{ flex: 1, marginLeft: 10, backgroundColor: colors.white, borderRadius: 10, padding: 10, }}>

						<View style={{ justifyContent: "space-between", }}>
							<Title color={colors.border}>Jobs</Title>
							<Row style={{ paddingVertical: 5 }}>
								<Heading fontSize={30}>86</Heading>
							</Row>
							<View style={{ borderRadius: 50, marginTop: 10, alignItems: "flex-end" }}>
								<Regular  >Current month</Regular>
							</View>
						</View>

					</View> */}

				</Row>
			</View>
		)
	}


	const jobsListing = (title, list, type) => {
		return (
			<View style={{ marginTop: 5 }}>
				<FlatList
					scrollEnabled={false}
					ListHeaderComponent={<>
						<Heading color={colors.black} style={{ marginTop: 10, marginBottom: 10 }}>{title}</Heading>
					</>}
					data={list}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={({ item, index }) => <JobView item={item} index={index} type={type} />}
				/>
			</View>
		)
	}



	return (
		<RootView isInBottomTab>
			<MyHeader hideBackButton title="Dashboard" style={{ marginHorizontal: -10, }} />
			<FlatList
				data={[0]}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
					{statsView()}
					{jobsListing("Live Jobs", [referene[0]], "live")}
					{jobsListing("Upcoming Jobs", referene, "upcoming")}
				</>}
			/>

		</RootView>
	)
}


const __styles = StyleSheet.create({
	profile_container: {
		backgroundColor: colors.lightBG,
		padding: 10,
		borderRadius: 10,
	},

	taskView: {
		backgroundColor: colors.white,
		padding: 10,
		borderRadius: 10,
		marginBottom: 10,
		marginTop: 5
	},
	chip: {
		alignSelf: "flex-start",
		borderRadius: 30,
		marginLeft: 15
	},
	some_shadow: {
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.22,
		shadowRadius: 2.22,

		elevation: 3,

	}
})



const referene = [
	{
		referene: "Liam Carter",
		date: "May 29",
		status: "pending",
		time: "09:30 PM",
		phone: "+44 12 2324 6723",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "pickup", address: "Scheme 2 Farid Town, Sahiwal, Pakistan" },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		person: 2,
		locations: 2,
		bag: 1,
		price: 80,
	},
	{
		referene: "Rosario Warren",
		date: "Jul 05",
		time: "01:30 PM",
		phone: "+44 10 0294 2048",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		person: 1,
		status: "assigned",
		locations: 5,
		bag: 1,
		price: 150,
		driver: {
			id: 3,
			name: "Michael Johnson",
			profile: "https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
			car: "Ford Mustang",
			carType: "7 Seater",
			number: "+44 7500 112233",
			earned: 20,
			date: "May 29, 09:30PM",
			jobs: 1,
			stutus: "On Job",
			stutusColor: "#A8D14B",
		},
	},

	{
		referene: "Shelly Hernandez",
		date: "Apr 30",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
		status: "live",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		driver: {
			id: 4,
			name: "David Goggin",
			profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s",
			car: "Chevrolet Silverado",
			number: "+44 7500 445566",
			carType: "7 Seater",
			earned: 250,
			date: "May 29, 09:30PM",
			jobs: 10,
			stutus: "Finished",
			stutusColor: "#3B864B",
		},
		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	},

	{
		referene: "Rigoberto Ortega",
		date: "Jun 31",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
		status: "completed",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		driver: {
			id: 5,
			name: "David Brown",
			profile: "https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740",
			car: "BMW 3 Series",
			number: "+44 7600 778899",
			carType: "Saloon",
			earned: 300,
			date: "May 29, 09:30PM",
			jobs: 2,
			stutus: "Pending",
			stutusColor: "#EBBD46",

		},
		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	},


	{
		referene: "Gerard Fischer",
		date: "Sep 31",
		time: "01:30 AM",
		phone: "+44 23 2238 1039",
		status: "cancelled",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],

		person: 5,
		locations: 2,
		bag: 2,
		price: 250,
		estimated: 120
	}

]



export default Dashboard
