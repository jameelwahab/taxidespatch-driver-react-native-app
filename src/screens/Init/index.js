import RootView from "../../components/RootView"
import MyHeader from "../../components/MyHeader"
import { View } from "react-native"
import { Heading, Regular } from "../../components/Typography"
import MyLoader from "../../components/MyLoading"
import { useEffect } from "react"
import { JOBS_LIST } from "../../DAL"
import { storage } from "../../functions/mmkv"
import { routes } from "../../navigations/routes"

const InitScreen = ({ navigation }) => {

	const jobList = async () => {

		const res = await JOBS_LIST({

			data: { search: "" },
			navigation,
		},)
		if (!!res && res.code == 200) {
			storage.set("job_list", JSON.stringify(res))
			navigation.navigate(routes.bottomTab)
		}

	}

	useEffect(() => {
		if (!!storage.getString("token")) {
			jobList()
		}
		else
			navigation.navigate(routes.login)

	}, [])

	return <RootView>
		<MyHeader title="" hideBackButton style={{ marginHorizontal: -10 }} />
		<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
			<View style={{ marginBottom: 150, alignItems: 'center', justifyContent: 'center' }}>
				<Heading fontSize={35} style={{}}>Carbee</Heading>
				<Regular fontFamily="b">We are glad to have to back</Regular>
			</View>
			<MyLoader enable={true} />
		</View>
	</RootView>
}

export default InitScreen
