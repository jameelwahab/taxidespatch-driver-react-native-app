import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView'
import { FlatList, ScrollView, StyleSheet, View } from "react-native"
import { Heading, Regular, Title } from '../../../components/Typography';
import { colors, icons } from '../../../utils';
import { Row } from '../../../UIComponents/FlexViews';
import CircaleIconView from '../../../components/CircleIconView';
import { useState } from 'react';
import JobView from '../../../MajorComponents/JobView';
import MyChip from '../../../components/MyChip';
import { routes } from '../../../navigations/routes';
import dayjs from "dayjs"
import { storage } from '../../../functions/mmkv';
import numFormatter from '../../../functions/clipCount';


const Earnings = ({ navigation }) => {
	const [list, setList] = useState(JSON.parse(storage.getString("job_list")).jobs || [])

	const user = JSON.parse(storage.getString("user"))

	const [filters, setFilters] = useState({
		startDate: "24-05-2024",
		endDate: "24-05-2025"
	})

	function filterList() {
		return list.filter(el => el.job_status == 'completed')
	}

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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(user.total_earning)}</Heading>
						</Row>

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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(user.job_count)}</Heading>
						</Row>


					</View>


				</Row>
			</View>
		)
	}


	const joblisting = () => {
		return (
			<View style={{ marginTop: 10 }}>
				<Title style={{ marginBottom: 5 }}>Completed Jobs</Title>
				<FlatList
					scrollEnabled={false}
					data={filterList()}
					renderItem={({ item, index }) => <JobView item={item} index={index} hideStatus />}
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
