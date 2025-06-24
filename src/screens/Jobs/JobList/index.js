import { FlatList, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import MyRefreshingControl from '../../../components/MyRefreshingControl'
import { Flex } from '../../../UIComponents/FlexViews'
import { colors, } from '../../../utils'
import { Regular } from '../../../components/Typography'
import JobView from '../../../MajorComponents/JobView'
import { JOBS_LIST } from '../../../DAL'
import MyLoader from '../../../components/MyLoading'
import EmptyView from '../../../components/MyEmptyView'
import { storage } from '../../../functions/mmkv'

const JobList = ({ navigation }) => {
	const [selectedTab, setSelectedTab] = useState(0)
	const [list, setlist] = useState([]);
	const [refreshing, setRefreshing] = useState(false)
	const [loading, setLoading] = useState(false)
	const tabs = [
		{
			key: "all",
			title: "All",
		},
		{
			title: "Assigned",
			key: "assigned"
		},
		{
			key: "live",
			title: "Live",
		},
		{
			key: "completed",
			title: "Completed",
		},
		{
			title: "Cancelled",
			key: "cancelled"
		}

	];

	const tab_ref = useRef(null)

	const getList = async () => {
		if (list.length == 0)
			setLoading(true)
		const res = await JOBS_LIST({
			data: {
				search: "",
			}
		})

		if (!!res && res.code == 200) {
			setlist(res.jobs)
			setRefreshing(false)
			setLoading(false)
			// storage.set("job_list", JSON.stringify(res.jobs))
		} else {

			setRefreshing(false)
			setLoading(false)
		}


	}

	useEffect(() => {
		getList();
	}, [])

	const onRefresh = () => {
		setRefreshing(true)
		getList()
		return null
	}

	function filterList() {
		if (selectedTab == 0) return list;
		return list.filter(el => el.job_status.toLowerCase() == tabs[selectedTab].key)
	}



	const tabsViews = () => {
		return (
			<FlatList
				data={tabs}
				style={{
					maxHeight: 45,
					overflow: 'hidden',
					marginVertical: 10,
					backgroundColor: colors.white,
					marginHorizontal: 10,
					borderRadius: 5,
					paddingVertical: 5,
				}}
				ref={tab_ref}
				KeyExtractor={(_, index) => index.toString()}
				horizontal
				contentContainerStyle={{ paddingHorizontal: 5 }}
				showsHorizontalScrollIndicator={false}
				renderItem={({ item, index }) =>
					<Pressable
						onPress={() => {
							tab_ref?.current?.scrollToIndex({
								index: index,
								animated: true,
								viewPosition: 0.5
							})
							setSelectedTab(index)
						}}
						style={{
							borderRadius: 7,
							paddingHorizontal: 20,
							paddingTop: 6,
							alignItems: "center",
							backgroundColor: index == selectedTab ? colors.primary : undefined,
						}}>
						<Regular
							fontFamily="b"
							color={index == selectedTab ? colors.white : undefined}
						>
							{item.title}
						</Regular>

					</Pressable>
				}
			/>
		)
	}

	return (
		<RootView isInBottomTab paddingHorizontal={0} >
			<MyHeader showDrawer hideBackButton title='Jobs' />
			{tabsViews()}
			<Flex flex={1}>
				<Flex flex={1}>
					<FlatList
						data={filterList()}
						refreshControl={<MyRefreshingControl
							refreshing={refreshing}
							onRefresh={onRefresh}
						/>
						}
						renderItem={({ item, index }) =>
							<JobView item={item} index={index} from="jobs" />
						}
						showsVerticalScrollIndicator={false}
						ListEmptyComponent={!loading && <EmptyView />}
						contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 50 }}
					/>

				</Flex>
			</Flex>

			<MyLoader enable={loading && !refreshing} />
		</RootView>
	)
}


export default JobList
