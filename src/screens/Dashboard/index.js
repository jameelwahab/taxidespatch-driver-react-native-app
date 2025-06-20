import { Description, Heading, Title } from "../../components/Typography"
import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import MyRefreshingControl from "../../components/MyRefreshingControl"
import { FlatList, View, StyleSheet } from "react-native"
import { Row } from "../../UIComponents/FlexViews"
import { colors, icons } from "../../utils"
import CircaleIconView from "../../components/CircleIconView"
import JobView from "../../MajorComponents/JobView"
import { storage } from "../../functions/mmkv"
import { useEffect, useState } from "react"
import EmptyView from "../../components/MyEmptyView"
import numFormatter from "../../functions/clipCount"
import { DASHBOARD_DATA } from "../../DAL"
import { setLocale } from "yup"
import MyLoader from "../../components/MyLoading"

const Dashboard = ({ navigation }) => {
	const [earning, setEarning] = useState(0)
	const [totalJobs, setTotalJobs] = useState(0)
	const [todayList, setTodayList] = useState([]);
	const [upcomeList, setUpComeList] = useState([]);

	const [loading, setLoading] = useState(false)
	const [refreshing, setRefreshing] = useState(false)


	const onRefresh = () => {
		setRefreshing(true)
		getList()
		return null
	}

	const getList = async () => {
		const res = await DASHBOARD_DATA({ navigation })
		if (!!res && res.code == 200) {
			setEarning(res.dashboard.total_earning)
			setTotalJobs(res.dashboard.completed_jobs_count)
			setTodayList(res.dashboard.todays_jobs)
			setUpComeList(res.dashboard.upcoming_jobs)

			// storage.set("today_list", JSON.stringify(res.dashboard.todays_jobs))
			// storage.set("upcoming_list", JSON.stringify(res.dashboard.upcoming_jobs))

			// let user = storage.getString("user");
			// if (user == undefined) return
			// user = JSON.parse(storage.getString("user"))

			// user = {
			// 	...user,
			// 	job_count: res.dashboard.completed_jobs_count,
			// 	total_earning: res.dashboard.total_earning,
			// };
			//
			// storage.set("user", JSON.stringify(user))
		}
		setLoading(false)
		setRefreshing(false)
	}

	useEffect(() => {
		setLoading(true)
		getList()
	}, [])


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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(earning)}</Heading>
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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(totalJobs)}</Heading>
						</Row>


						<View style={{ backgroundColor: colors.white, alignItems: "flex-end", marginTop: 5 }}>
							<Description color={colors.secondary} >This month</Description>
						</View>
					</View>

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
					ListEmptyComponent={<EmptyView label={`${title.split(' ')[0]} jobs not found`} />}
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
				refreshControl={
					<MyRefreshingControl
						refreshing={refreshing}
						onRefresh={onRefresh}
					/>
				}
				contentContainerStyle={{ paddingBottom: 50 }}
				renderItem={() => <>
					{statsView()}
					{jobsListing("Today Jobs", todayList)}
					{jobsListing("Upcoming Jobs", upcomeList)}
				</>
				}
			/>

			<MyLoader enable={loading} />
		</RootView>
	)
}

export default Dashboard
