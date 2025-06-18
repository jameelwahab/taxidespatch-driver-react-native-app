import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView'
import { FlatList, Pressable, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import { Description, Heading, Regular, Title } from '../../../components/Typography';
import { colors, icons } from '../../../utils';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import { IconButton } from '../../../components/Buttons';
import MyCalender from '../../../components/MyCalender';
import CircaleIconView from '../../../components/CircleIconView';
// import { routes } from "../../../navigations"
import { useRef, useState } from 'react';
import clipName from '../../../functions/clipName';
import JobView from '../../../MajorComponents/JobView';
import MyChip from '../../../components/MyChip';
import { routes } from '../../../navigations/routes';
import dayjs from "dayjs"


const Earnings = ({ navigation }) => {
	const ref_calender = useRef(null);
	const [filters, setFilters] = useState({
		startDate: "24-05-2024",
		endDate: "24-05-2025"
	})

	const filtersView = () => {
		if (!filters.startDate || !filters.endDate) return null;
		return (
			<Row alignItems="center" marginTop={10} >
				<Regular>Filtered by: </Regular>
				<MyChip title={`${dayjs(filters.startDate).format("MMM DD, YYYY")} - ${dayjs(filters.endDate).format("MMM DD, YYYY")}`}
				 onPress={() => setFilters({ startDate: "", endDate: "" })} />
			</Row>
		)
	}

	const statsView = () => {
		return (
			<View style={{ paddingBottom: 10, marginTop: 10 }}>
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


						{/* <View style={{ backgroundColor: colors.white, alignItems: "flex-end", marginTop: 5 }}>
							<Description color={colors.secondary} >Since last month</Description>
						</View> */}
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


						{/* <View style={{ backgroundColor: colors.white, alignItems: "flex-end", marginTop: 5 }}>
							<Description color={colors.secondary} >This month</Description>
						</View> */}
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

	const topView = () => {
		return (
			<View style={{ marginTop: 15 }}>

				<View style={__styles.container}>

					<Row alignItems="center" justifyContent="space-between">
						<Title color={colors.border}>Total Eearning</Title>
						<IconButton
							handlePress={() => ref_calender.current.openModal()}
							icon={icons.calendar}
						/>
					</Row>
					<Row style={{ paddingVertical: 10 }}>
						<Heading fontSize={35} color={colors.icons}>£</Heading>
						<Heading fontSize={35}>18.9k</Heading>
					</Row>

				</View>

				<View style={[__styles.container, { marginVertical: 10 }]}>

					<Row alignItems="center" justifyContent="space-between">
						<Title color={colors.border}>Total Jobs</Title>
						<IconButton
							handlePress={() => ref_calender.current.openModal()}
							icon={icons.calendar}
						/>
					</Row>

					<Row style={{ paddingVertical: 10 }}>
						<Heading fontSize={35}>80</Heading>
					</Row>

				</View>

				<MyCalender
					ref={ref_calender}
				/>

			</View>
		)
	}


	const __renderItem = ({ item, index, type }) => {
		return (
			<TouchableOpacity
				activeOpacity={0.8}
				onPress={() => navigation.navigate(routes.jobsDetail, { item, type })}
				style={{ backgroundColor: colors.white, padding: 10, borderRadius: 10, marginBottom: 10 }}>


				<Row alignItems="center">
					<View style={{ backgroundColor: colors.secondary, width: 30, height: 30, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}>
						<Description color={colors.white}>{clipName(item.referene)}</Description>
					</View>
					<View style={{ marginLeft: 5 }}>
						<Title style={{}}>{item.referene}</Title>
					</View>
				</Row>

				<View style={{ marginTop: 15 }}>

					<Row alignItems="center" justifyContent="space-between">

						<View style={{ alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
							<Row>

								<CircaleIconView
									icon={() => icons.cash(undefined, 10)}
									color={colors.secondary}
								/>

								<Regular fontFamily="b" style={{ marginLeft: 5 }}>Price</Regular>
							</Row>
							<Heading style={{ marginTop: 3 }}>£20</Heading>
						</View>

						<View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} />


						<View style={{ alignItems: 'center', }}>
							<Row>

								<CircaleIconView
									icon={() => icons.money(colors.pickerPointer, 10)}
									color={colors.pickerPointer}
									size={20}
								/>

								<Regular fontFamily="b" style={{ marginLeft: 5 }}>Pay Type</Regular>
							</Row>
							<Row style={{ paddingTop: 5 }} >

								<Row alignItems="center">
									<Description fontFamily="s" style={{ marginRight: 5 }}>Cash</Description>
								</Row>

							</Row>
						</View>


						<View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} />

						<Pressable
							onPress={() => Linking.openURL("tel:03013636007")}
							style={{ alignItems: 'center' }}>
							<Row>
								{icons.phoneImg()}
								<Regular fontFamily="b" style={{ marginLeft: 5 }}>Contact</Regular>
							</Row>
							<Row style={{ paddingTop: 5 }} >

								<Row alignItems="center">
									<Description fontFamily="s" style={{ marginRight: 0 }}>{item.phone}</Description>
								</Row>

							</Row>
						</Pressable>

					</Row>

				</View>

				<View style={{ marginTop: 15 }}>

					<Row alignItems="center" justifyContent="space-between">


						<View style={{ alignItems: 'center', }}>
							<Regular fontFamily="b" style={{ marginLeft: 5 }}>Passengers</Regular>

							<Row style={{ paddingTop: 15 }} >

								<Row style={{ paddingRight: 15 }} alignItems="center">
									<Description style={{ marginRight: 5 }}>2</Description>

									<CircaleIconView
										icon={() => icons.person(colors.pickerPointer, 8)}
										color={colors.pickerPointer}
										size={15}
									/>
								</Row>

								<Row alignItems="center">
									<Description style={{ marginRight: 5 }}>2</Description>
									<CircaleIconView
										icon={() => icons.child(colors.pickerPointer, 10)}
										color={colors.pickerPointer}
										size={18}
									/>
								</Row>

							</Row>
						</View>

						<View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} />

						<View style={{ alignItems: 'center', }}>
							<Row>
								<Regular fontFamily="b" style={{ marginLeft: 5, }}>Luggages</Regular>
							</Row>
							<Row style={{ paddingTop: 15 }} >

								<Row style={{ paddingRight: 15 }}>
									<Description style={{ marginRight: 5 }}>3</Description>
									<CircaleIconView
										icon={() => icons.handBag(colors.dropPointer, 8)}
										color={colors.dropPointer}
										size={15}
									/>
								</Row>

								<Row>
									<Description style={{ marginRight: 5 }}>4</Description>
									<CircaleIconView
										icon={() => icons.luggage(colors.dropPointer, 8)}
										color={colors.dropPointer}
										size={18}
									/>
								</Row>

							</Row>
						</View>

						<View style={{ height: "100%", width: 1, backgroundColor: colors.border, opacity: 0.2 }} />


						<View style={{ alignItems: 'center', }}>
							<Row>
								<CircaleIconView
									icon={() => icons.carSchedule(colors.secondary, 12)}
									color={colors.secondary}
								/>
								<Regular fontFamily="b" style={{ marginLeft: 5 }}>Schedule</Regular>
							</Row>
							<View style={{ paddingTop: 5 }} >

								<Row style={{ paddingRight: 15, paddingBottom: 5 }} alignItems="center">
									<Description fontFamily="s" style={{ marginRight: 5 }}>29, May</Description>
								</Row>

								<Row alignItems="center">
									<Description fontFamily="s" style={{ marginRight: 5 }}>09:23 PM</Description>
								</Row>

							</View>
						</View>

					</Row>

				</View>

				<View style={{ marginTop: 10 }}>
					{item.locationsArr.map((x, i) => (
						<Row alignItems="center" marginTop={5} key={i}>
							{icons.location(x?.type == "pickup" ? "#428D4D" : "#D73131", 15)}
							<Flex ml={5}>
								<Description fontFamily="s" numberOfLines={1}>{x?.address}</Description>
							</Flex>
						</Row>
					))}
				</View>


			</TouchableOpacity>
		)
	}


	const joblisting = () => {
		return (
			<View style={{ marginTop: 10 }}>
				<Title style={{ marginBottom: 5 }}>Completed Jobs</Title>
				<FlatList
					scrollEnabled={false}
					data={referene}
					renderItem={({ item, index }) => <JobView item={item} index={index} />}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={{ paddingBottom: 50 }}
				/>

			</View>
		)
	}


	return (
		<RootView>
			<MyHeader title="Total Earnings"
				rightIconOnPress={() => navigation.navigate(routes?.earningFilter)}
				rightIcon={() => <CircaleIconView
					icon={() => icons.filter(colors.white, 16)}
					color={colors.secondary}
					size={25}
					noOpacity
				/>} />
			<ScrollView showsVerticalScrollIndicator={false}>
				{filtersView()}
				{statsView()}
				{joblisting()}
			</ScrollView>
		</RootView>
	)
}

const __styles = StyleSheet.create({
	container: {
		backgroundColor: colors.white,
		padding: 10,
		borderRadius: 5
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

export default Earnings;
