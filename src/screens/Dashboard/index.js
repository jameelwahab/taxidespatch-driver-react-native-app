import { Description, Heading, Regular, Title } from "../../components/Typography"
import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { FlatList, View, StyleSheet, Pressable, Image } from "react-native"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { colors, icons } from "../../utils"
import Divider from "../../UIComponents/Divider"
import { routes } from "../../navigations/routes"

const Dashboard = ({ navigation }) => {

	const statsView = () => {

		const jobs = [
			{
				title: "Current Months Earning",
				icon: icons.job,
				val: 5,
			},
			{
				title: "Total Earning",
				icon: icons.money,
				val: 20,
			},
		]

		return (
			<View style={{ paddingBottom: 10 }}>

				<View style={{ marginTop: 10 }}>
					<Row alignItems="center" justifyContent="space-between">
						{jobs.map((el, index) =>
							<View key={index} style={[
								{
									backgroundColor: index == 0 ? "#A3D3CD" : index == 1 ? "#DCEFAF" : "#E4B4B5",
									flex: 1,
									paddingVertical: 10,
									paddingHorizontal: 10,
									borderRadius: 10,
									marginLeft: index != 0 ? 10 : 0,
								}, __styles.some_shadow
							]}>
								<Row justifyContent="flex-end" alignItems='flex-end' style={{ flex: 1 }}>
									{el.icon(index == 2 ? "#b8474f" : index == 1 ? "#b6db57" : index == 0 ? "#65b3ab" : undefined)}
								</Row>
								<View style={{ marginTop: 0 }}>
									<Heading align="right" fontSize={35} color={colors.black}>{"£"}{el.val}</Heading>
									<Regular fontFamily="b" fontSize={11} >{el.title}</Regular>
								</View>
							</View>
						)}
					</Row>

				</View>

			</View>
		)
	}

	const __renderItem = ({ item, index, type }) => {
		return (
			<Pressable
				onPress={() => navigation.navigate(routes.jobsDetail, { item, type })}
				style={__styles.taskView}>
				<Row alignItems="center">
					<Flex flex={1}>
						<Regular color={colors.primary} fontSize={16} fontFamily='S'  >{item?.referene}</Regular>
						<Row alignItems="center">
							<Description fontFamily='M' >{item?.phone}</Description>

							<View style={{ marginLeft: 5, paddingHorizontal: 8, paddingVertical: 1, backgroundColor: statusColors[item?.status]?.bg, borderRadius: 10 }}>
								<Description style={{ textTransform: "capitalize" }} fontFamily='B' color={statusColors[item?.status]?.text} >{item?.status}</Description>
							</View>
						</Row>
					</Flex>
					<Flex>
						<Title color={colors.primary} >£{item?.price}</Title>
					</Flex>
				</Row>



				<Row marginTop={5}>




					<Flex flex={1}>
						<View style={[__styles.chip, { marginLeft: 0 }]} >

							<Row alignItems="center">
								{icons.calendar(colors.primary, 15)}
								<Flex ml={2}>
									<Regular color={colors.primary} fontFamily='B'   >{item?.date}, {item?.time}</Regular>
								</Flex>
							</Row>
						</View>

					</Flex>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}



					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.personWithChild(colors.icons, 15)}
							<Flex ml={2}>
								<Regular color={colors.icons}   >{item?.person}</Regular>
							</Flex>
						</Row>
					</View>

					{/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}


					<View style={__styles.chip} >
						<Row alignItems="center">
							{icons.totalbags(colors.icons, 15)}
							<Flex ml={2}>
								<Regular color={colors.icons}   >{item?.locations}</Regular>
							</Flex>
						</Row>
					</View>


					{/* <Flex flex={1} alignItems="flex-end">

            <Description underlined color={colors.primary}>View Detail</Description>

          </Flex> */}



				</Row>

				<View style={{ marginHorizontal: 20 }}>
					<Divider bgColor={colors.primary + "22"} style={{ marginHorizontal: 20 }} height={1} mt={10} />
				</View>
				{item.locationsArr.map((x, i) => (
					<Row alignItems="center" marginTop={5} key={i}>
						{icons.location(x?.type == "pickup" ? "#428D4D" : "#D73131", 15)}
						<Flex ml={5}>
							<Regular  >{x?.address}</Regular>
						</Flex>
					</Row>
				))}

			</Pressable >
		)
	}

	const jobsListing = (title, list, type) => {
		return (
			<View style={{ marginTop: 5 }}>
				<FlatList
					scrollEnabled={false}
					ListHeaderComponent={<>
						<Heading color={colors.black} style={{ marginBottom: 5 }}>{title}</Heading>
						<View style={{ marginBottom: 5 }} />
					</>}
					data={list}
					KeyExtractor={(_, index) => index.toString()}
					renderItem={({ item, index }) => __renderItem({ item, index, type: type })}
				/>
			</View>
		)
	}



	return (
		<RootView >
			<MyHeader hideBackButton title="Dashboard" style={{ marginHorizontal: -10, }} />
			<FlatList
				data={[0]}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
					{statsView()}
					{jobsListing("Live Jobs", [referene[0]], "live")}
					{jobsListing("Up Coming Jobs", referene, "upcoming")}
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
		backgroundColor: colors.lightBG,
		padding: 10,
		borderWidth: 1,
		borderColor: colors.primary + "22",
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

let statusColors = {
	"cancelled": {
		bg: "#DE4841",
		text: "#FFFFFF"
	},
	"pending": {
		bg: "#EBBD46",
		text: "#000000"
	},
	"live": {
		// bg: "#EBBD46",
		bg: "#A8D14B",
		text: "#000000"
	},
	"completed": {
		bg: "#3B864B",
		text: "#FFFFFF"
	},
	"assigned": {
		bg: "#428EDA",
		text: "#FFFFFF"
	}
}

export default Dashboard
