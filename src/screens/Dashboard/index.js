import { Description, Heading, Regular, Title } from "../../components/Typography"
import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { FlatList, View, StyleSheet, Pressable } from "react-native"
import { Flex, Row } from "../../UIComponents/FlexViews"
import { colors, icons } from "../../utils"
import Divider from "../../UIComponents/Divider"
import { routes } from "../../navigations/routes"

const Dashboard = ({ navigation }) => {

	const __renderItem = ({ item, index, type }) => {
		return (
			<Pressable
				onPress={() => navigation.navigate(routes.jobsDetail, { type: type })}
				style={__styles.taskView}>
				<Row alignItems="center">
					<Flex flex={1}>
						<Regular color={colors.primary} fontSize={16} fontFamily='S'  >{item?.referene}</Regular>
						<Description>{item?.phone}</Description>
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
							{icons.person(colors.icons, 15)}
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
							{icons.luggage(colors.icons, 15)}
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
					<Row alignItems="center" marginTop={5} >
						{icons.location(x?.type == "pickup" ?
							colors.pickerPointer :
							colors.dropPointer,
							15)}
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
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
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
		price: 80
	},
	{
		referene: "Ava Thompson",
		date: "Feb 05",
		time: "01:30 PM",
		phone: "+44 10 0294 2048",
		locationsArr: [
			{ type: "pickup", address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan", },
			{ type: "drop", address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan" }
		],
		person: 1,
		locations: 5,
		bag: 1,
		price: 150
	},
	{
		referene: "Samir Taylor",
		date: "May 30",
		time: "11:30 AM",
		phone: "+44 23 2238 1039",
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
