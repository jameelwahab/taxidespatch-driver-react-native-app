import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView'
import MyRefreshingControl from '../../../components/MyRefreshingControl'
import { FlatList, ScrollView, StyleSheet, View } from "react-native"
import { Heading, Regular, Title } from '../../../components/Typography';
import { colors, icons } from '../../../utils';
import { Row } from '../../../UIComponents/FlexViews';
import CircaleIconView from '../../../components/CircleIconView';
import { useEffect, useState } from 'react';
import JobView from '../../../MajorComponents/JobView';
import MyChip from '../../../components/MyChip';
import { routes } from '../../../navigations/routes';
import dayjs from "dayjs"
import { storage } from '../../../functions/mmkv';
import numFormatter from '../../../functions/clipCount';
import { EARNING_DETAILS } from '../../../DAL';
import MyLoader from '../../../components/MyLoading';


const Earnings = ({ navigation, route }) => {
	const [list, setList] = useState([])
	const [loading, setLoading] = useState(false)
	const [refreshing, setRefreshing] = useState(false)

	const [user, setUser] = useState({})

	const [filters, setFilters] = useState({
		startDate: "",
		endDate: ""
	})

	function filterList() {
		return list.filter(el => el.job_status == 'completed')
	}

	async function getEarningDetails() {
		let data = {}
		if (!!filters.startDate) {
			data = {
				start_date: dayjs(filters.startDate).format("YYYY-MM-DD"),
				end_date: dayjs(filters.endDate).format("YYYY-MM-DD")
			}

		}

		const res = await EARNING_DETAILS({
			navigation,
			data
		})

		if (!!res && res.code == 200) {
			console.log(res.dashboard)
			setList(res.dashboard.completed_jobs)
			setUser({
				total_earning: res.dashboard.total_earning,
				job_count: res.dashboard.completed_jobs_count
			})
		}

		setLoading(false)
		setRefreshing(false)
	}

	useEffect(() => {
		setLoading(true)
		getEarningDetails()
	}, [filters])

	useEffect(() => {
		setFilters({
			startDate: route?.params?.values.startDate,
			endDate: route?.params?.values.endDate
		})
	}, [route?.params?.values])



	const onRefresh = () => {
		setRefreshing(true)
		getEarningDetails()
		return null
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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(user.total_earning || 0)}</Heading>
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
							<Heading style={{ marginLeft: 4 }} fontSize={30} color={colors.black}>{numFormatter(user.job_count || 0)}</Heading>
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
				rightIconOnPress={() => navigation.navigate(routes?.earningFilter, { filters })}
				rightIcon={() => <CircaleIconView
					icon={() => icons.filter(colors.white, 16)}
					color={colors.secondary}
					size={25}
					noOpacity
				/>} />
			<FlatList
				data={[1]}
				showsVerticalScrollIndicator={false}
				refreshControl={<MyRefreshingControl
					refreshing={refreshing}
					onRefresh={onRefresh}
				/>
				}
				KeyExtractor={(_, index) => index.toString()}
				renderItem={() =>
					<>
						{filtersView()}
						{statsView()}
						{joblisting()}
					</>
				}
			/>

			<MyLoader enable={loading} />
		</RootView>
	)
}

export default Earnings;
