import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { StyleSheet, View, Animated, Pressable, ScrollView, Linking, ImageBackground, Image, useAnimatedValue } from 'react-native'
import SwipeButton from 'rn-swipe-button';
import { colors, fonts, icons } from '../../../utils'
import { Description, Regular, Title } from '../../../components/Typography';
import { useEffect, useState } from 'react';
import Divider from '../../../UIComponents/Divider';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import { routes } from '../../../navigations/routes';

const JobStart = ({ navigation, route }) => {
	const { item } = route.params;
	const [currPoint, setCurrPoint] = useState(0)
	const [currInd, setCurrInd] = useState((list.length - 1) - currPoint);
	const opacityEffect = useAnimatedValue(1);

	const openMap = () => {
		let lat = 30.663292;
		let lng = 73.0959501;
		let label = "en";
		const scheme = Platform.select({
			ios: `maps://?q=${label}&ll=${lat},${lng}`,
			android: `geo:${lat},${lng}?q=${lat},${lng}(${label})`,
		});

		if (scheme) {
			Linking.openURL(scheme).catch(err =>
				console.error('Error opening map: ', err),
			);
		}

	}

	useEffect(() => {
		if (currPoint == 0) return
		setTimeout(() => {
			setCurrInd((list.length - 1) - currPoint)
		}, 300)
		Animated.sequence([
			Animated.timing(opacityEffect, {
				toValue: 0,
				duration: 300,
				useNativeDriver: true
			}),
			Animated.timing(opacityEffect, {
				toValue: 1,
				duration: 300,
				useNativeDriver: true
			}),
		]).start()
	}, [currPoint])

	const topView = () => {
		return (
			<Animated.View style={{ marginHorizontal: -10, flex: 1, opacity: opacityEffect }}>
				<Pressable
					onPress={() => openMap()}
					style={{ height: "105%", width: '100%', borderRadius: 10, overflow: "hidden", borderWidth: 1, borderColor: colors.primary + "22", }}>
					<ImageBackground
						source={require("../../../assets/temp/map.png")}
						style={{ height: "100%", width: "100%" }}
					>
						<View style={{ alignItems: "center", justifyContent: "center", position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
							{icons.location(colors.tomato, 32)}
						</View>
						<View style={{ position: "absolute", left: 5, bottom: 5 }}>
							<Image
								source={require("../../../assets/temp/google.png")}
								style={{ height: 20, width: 60 }}
							/>
						</View>

					</ImageBackground>
				</Pressable>
			</Animated.View>
		)
	}

	const swiperBtn = () => {
		return (
			<View style={{ marginTop: "auto" }}>
				<SwipeButton
					railBackgroundColor={colors.primary}
					shouldResetAfterSuccess={true}
					disableActiveOpacity={true}
					onSwipeSuccess={() => {
						if (currPoint == list.length - 1) navigation.navigate(routes.jobFinish)
						else setCurrPoint(currPoint + 1)
					}}
					railStyles={{
						backgroundColor: colors.primary,
						borderWidth: 0,
					}}
					thumbIconBackgroundColor={colors.lightBG}
					height={50}
					containerStyles={{
						paddingVertical: 5,
						paddingHorizontal: 2,
						marginHorizontal: 0,
					}}
					thumbIconComponent={() => icons.doubleright()}
					thumbIconStyles={{
						borderWidth: 0,
					}}
					titleStyles={{
						fontSize: 15,
						color: colors.white,
						includeFontPadding: false,
						fontFamily: fonts.bold
					}}
					title="Picked"
				/>
			</View>
		)

	}

	const jobsDetails = () => {
		const index = currInd;
		return (
			<View>
				<Animated.View style={{ opacity: opacityEffect }}>
					<Title fontFamily="b">{list[index].title}</Title>
					<Regular fontFamily="m">{list[index].address}</Regular>
				</Animated.View>

				<Divider height={1} mb={15} mt={10} />

				<View>
					<Row>

						<Flex flex={1} style={{ paddingRight: 30 }}>
							<Title style={{ marginBottom: 5 }}>Passengers</Title>
							<Row alignItems="center" justifyContent="space-between">
								<Regular style={{ marginBottom: 5 }}>Adult</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].passengers.adult}</Title>
								</Animated.View>
							</Row>

							<Row alignItems="center" justifyContent="space-between">
								<Regular>Kids</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].passengers.kids}</Title>
								</Animated.View>
							</Row>
						</Flex>


						<Flex flex={1} style={{ paddingRight: 30 }}>
							<Title style={{ marginBottom: 5 }}>Luggags</Title>
							<Row alignItems="center" justifyContent="space-between">
								<Regular style={{ marginBottom: 5 }}>Bags</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].luggage.bags}</Title>
								</Animated.View>
							</Row>
							<Row alignItems="center" justifyContent="space-between">
								<Regular>Heavy Bags</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].luggage.heavBags}</Title>
								</Animated.View>
							</Row>
						</Flex>

					</Row>

					<Title style={{ marginTop: 5, marginBottom: 5 }}>Extra</Title>

					<Row alignItems="center" justifyContent="space-between">

						<Flex flex={1} style={{ paddingRight: 30 }}>
							<Row alignItems="center" justifyContent="space-between">
								<Regular >Wheels</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].extra.wheel}</Title>
								</Animated.View>
							</Row>
						</Flex>

						<Flex flex={1} style={{ paddingRight: 30 }}>
							<Row alignItems="center" justifyContent="space-between">
								<Regular>Heavy Bags</Regular>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].extra.bagsit}</Title>
								</Animated.View>
							</Row>
						</Flex>

					</Row>

				</View>

				<Divider height={1} mb={15} mt={15} />

				<Animated.View style={{ overflow: "hidden", }}>
					<Title>Notes</Title>
					<Animated.View style={{ opacity: opacityEffect }}>
						<Description >
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eu semper libero, vel varius eros. Curabitur eleifend vulputate interdum. Integer accumsan odio in metus porta, eget pretium quam blandit. Donec dapibus a dolor id tristique. Fusce iaculis orci nec nibh porttitor aliquam. Sed eros dolor, ullamcorper et orci a, placerat eleifend felis. Curabitur at viverra dui. Vivamus aliquam ornare nisi, sed elementum dui cursus vitae. Duis sit amet ultricies enim. Nulla faucibus sollicitudin quam, a facilisis ligula posuere a. Donec semper eros sit amet purus aliquam dignissim. Integer at sem metus. Aliquam sit amet augue faucibus, scelerisque lectus volutpat, condimentum turpis.
						</Description>
					</Animated.View>
				</Animated.View>



			</View>
		)
	}

	const bottoView = () => {
		return (
			<View style={__styles.bottom_container}>
				<ScrollView showsVerticalScrollIndicator={false} style={{}}>
					{jobsDetails()}
				</ScrollView>
				{swiperBtn()}
			</View>
		)
	}
	return (
		<RootView>
			<MyHeader
				title="Start Job"
			/>
			{topView()}
			{bottoView()}
		</RootView>
	)
}

const __styles = StyleSheet.create({
	bottom_container: {
		marginTop: 'auto',
		marginHorizontal: -10,
		paddingHorizontal: 10,
		paddingTop: 20,
		backgroundColor: colors.lightBG,
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
		maxHeight: 430,
	}
})


const list = [
	{
		date: "May 29",
		time: "05:15 PM",
		title: "Drop Pessengers",
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 4, kids: 2 },
		luggage: { bags: 7, heavBags: 2 },
		extra: { wheel: 1, bagsit: 1 },
	},
	{
		date: "May 29",
		time: "05:00 PM",
		title: "Reached at Destination",
		address: "Main Bazaar, Sahiwal, 57000, Pakistan",
		passengers: { adult: 5, kids: 0 },
		luggage: { bags: 2, heavBags: 10 },
		extra: { wheel: 0, bagsit: 1 },
	},
	{
		date: "May 29",
		time: "03:20 PM",
		title: "Heading to Destination",
		address: "Sahiwal Railway Station, Sahiwal, 57000, Pakistan",
		passengers: { adult: 3, kids: 1 },
		luggage: { bags: 7, heavBags: 4 },
		extra: { wheel: 1, bagsit: 1 },
	},
	{
		date: "May 29",
		time: "03:15 PM",
		title: "Picked up other pessengers",
		address: "Gulshan-e-Iqbal, Sahiwal, 57000, Pakistan",
		passengers: { adult: 1, kids: 6 },
		luggage: { bags: 10, heavBags: 1 },
		extra: { wheel: 0, bagsit: 0 },
	},
	{
		date: "May 29",
		time: "3:00 PM",
		title: "Reached at Pickup Location B",
		address: "Gulshan-e-Iqbal, Sahiwal, 57000, Pakistan",
		passengers: { adult: 4, kids: 2 },
		luggage: { bags: 3, heavBags: 4 },
		extra: { wheel: 1, bagsit: 1 },
	},
	{
		date: "May 29",
		time: "01:20 PM",
		title: "Heading to pick other pessengers",
		address: "Allama Iqbal Town, Lahore, 54000, Pakistan",
		type: "picking",
		passengers: { adult: 2, kids: 2 },
		luggage: { bags: 10, heavBags: 2 },
		extra: { wheel: 0, bagsit: 0 },
	},
	{
		date: "May 30",
		time: "01:15 PM",
		title: "Picked the pessengers",
		address: "Driver HQ, Lahore, 54000, Pakistan",
		passengers: { adult: 3, kids: 5 },
		luggage: { bags: 9, heavBags: 8 },
		extra: { wheel: 1, bagsit: 1 },
	},
	{
		date: "May 29",
		time: "01:00 PM",
		title: "Reached at Pickup Location A",
		address: "Gulshan-e-Iqbal, Sahiwal, 57000, Pakistan",
		passengers: { adult: 10, kids: 8 },
		luggage: { bags: 10, heavBags: 10 },
		extra: { wheel: 0, bagsit: 1 },
	},
	{
		date: "May 30",
		time: "12:00 PM",
		title: "Heading to Pickup",
		address: "Johar Town, Lahore, 54000, Pakistan",
		passengers: { adult: 7, kids: 6 },
		luggage: { bags: 12, heavBags: 0 },
		extra: { wheel: 1, bagsit: 0 },
	},
];

export default JobStart
