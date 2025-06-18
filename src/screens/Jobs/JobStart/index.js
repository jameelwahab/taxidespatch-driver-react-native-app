import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import OptionModal from '../../../components/OpenModal'
import { StyleSheet, View, Animated, Pressable, ScrollView, Linking, ImageBackground, Image, useAnimatedValue, TouchableOpacity, Alert } from 'react-native'
import SwipeButton from 'rn-swipe-button';
import { colors, fonts, icons } from '../../../utils'
import { Description, Regular, Title } from '../../../components/Typography';
import { useEffect, useRef, useState } from 'react';
import Divider from '../../../UIComponents/Divider';
import { Flex, Row } from '../../../UIComponents/FlexViews';
import { routes } from '../../../navigations/routes';
import CircaleIconView from '../../../components/CircleIconView';

const JobStart = ({ navigation, route }) => {
	const { item } = route.params;
	const [currPoint, setCurrPoint] = useState(0)
	const [currInd, setCurrInd] = useState((list.length - 1) - currPoint);
	const opacityEffect = useAnimatedValue(1);
	const ref_options = useRef(null);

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

	const onSelect = ({ key }) => {
		if (key == "detail") {
			ref_options.current.closeModal();
			navigation.navigate(routes.jobsDetail, { item, type: "upcoming" })
		}
		else if (key == "prev") {
			ref_options.current.closeModal();
			if (currPoint != 0) {
				setTimeout(() => {
					setCurrPoint(currPoint - 1)
				}, 300)
			}
		}
		else if (key == "cancel") {
			ref_options.current.closeModal()
			Alert.alert('Job Cancellation', 'Are you sure, you want to cancel this job', [
				{
					text: 'Yes',
					onPress: () => navigation.goBack(),
				},
				{
					text: 'No',
					onPress: () => null,
					style: 'cancel',
				},
			]);
		}

		return null;
	}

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
					railBackgroundColor={list[currInd].type == "normal" ? colors.secondary :
						list[currInd].type == "pickup" ? colors.pickerPointer :
							list[currInd].type == "drop" ? colors.dropPointer2 : colors.secondary
					}
					shouldResetAfterSuccess={true}
					disableActiveOpacity={true}
					onSwipeSuccess={() => {
						if (currPoint == list.length - 1) navigation.navigate(routes.jobFinish)
						else setCurrPoint(currPoint + 1)
					}}
					railStyles={{
						backgroundColor: list[currInd].type == "normal" ? colors.secondary :
							list[currInd].type == "pickup" ? colors.pickerPointer :
								list[currInd].type == "drop" ? colors.dropPointer2 : colors.secondary,
						borderWidth: 0,
					}}
					thumbIconBackgroundColor={colors.lightBG}
					height={50}
					containerStyles={{
						paddingVertical: 5,
						paddingHorizontal: 2,
						marginHorizontal: 0,
						borderWidth: 0,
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
					title={
						list[currInd].type == "heading" ? "Heading toward point  " + list[currInd].point
							: list[currInd].type == 'pickup' ? "Arrived at pickup  " + list[currInd].point
								: list[currInd].type == 'start' ? "Heading to dropoff  " + list[currInd].point
									: "Drop off " + list[currInd].point}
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
								<Row style={{ paddingBottom: 5, }} alignItems="center">
									<CircaleIconView
										icon={() => icons.person(colors.pickerPointer, 11)}
										color={colors.pickerPointer}
									/>
									<Regular style={{ marginLeft: 5 }}>Adult</Regular>
								</Row>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].passengers.adult}</Title>
								</Animated.View>
							</Row>

							<Row alignItems="center" justifyContent="space-between">
								<Row>
									<CircaleIconView
										icon={() => icons.child(colors.pickerPointer, 11)}
										color={colors.pickerPointer}
									/>
									<Regular style={{ marginLeft: 5 }}>Kids</Regular>
								</Row>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].passengers.kids}</Title>
								</Animated.View>
							</Row>
						</Flex>


						<Flex flex={1} style={{ paddingRight: 30 }}>
							<Title style={{ marginBottom: 5 }}>Luggags</Title>
							<Row alignItems="center" justifyContent="space-between">
								<Row style={{ paddingBottom: 5 }}>
									<CircaleIconView
										icon={() => icons.handBag(colors.dropPointer, 11)}
										color={colors.dropPointer}
									/>
									<Regular style={{ marginLeft: 5 }}>Bags</Regular>
								</Row>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].luggage.bags}</Title>
								</Animated.View>
							</Row>
							<Row alignItems="center" justifyContent="space-between">
								<Row style={{ paddingBottom: 5 }}>
									<CircaleIconView
										icon={() => icons.luggage(colors.dropPointer, 11)}
										color={colors.dropPointer}
									/>
									<Regular style={{ marginLeft: 5 }}>Heavy Bags</Regular>
								</Row>
								<Animated.View style={{ opacity: opacityEffect }}>
									<Title fontSize={15} fontFamily='S' >{list[index].luggage.heavBags}</Title>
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
				rightView={() =>
					<TouchableOpacity onPress={() => navigation.navigate(routes.jobsDetail, { item, type: "upcoming" })}>
						{icons.details(colors.white)}
					</TouchableOpacity>
				}
				title="Start Job"
			/>
			{topView()}
			{bottoView()}

			<OptionModal
				onSelect={onSelect}
				ref={ref_options}
			/>

		</RootView>
	)
}

const __styles = StyleSheet.create({
	bottom_container: {
		marginTop: 'auto',
		marginHorizontal: -10,
		paddingHorizontal: 10,
		paddingTop: 20,
		backgroundColor: colors.white,
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
		maxHeight: 430,
	}
})


const optionList = [
	{
		key: "detail",
		title: "Details",
		icon: icons.details,
	},
	{
		key: "prev",
		title: "Previous Point",
		icon: icons.doubleleft,
	},
	{
		key: "cancel",
		title: "Cancel Job",
		icon: icons.cross,
	}
]

const list = [
	{
		title: "Dropping off Pessengers",
		type: "drop",
		point: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 3, kids: 3 },
		luggage: { bags: 2, heavBags: 2 },
	},
	{
		title: "Dropping off Pessengers",
		type: "heading",
		point: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 3, kids: 3 },
		luggage: { bags: 2, heavBags: 2 },
	},
	{
		title: "Dropping off Pessengers",
		type: "drop",
		point: 1,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 2, kids: 2 },
		luggage: { bags: 5, heavBags: 5 },
	},
	{
		title: "Startings Journary toward drop offs",
		type: "start",
		point: 1,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 2, kids: 2 },
		luggage: { bags: 5, heavBags: 5 },
	},
	{
		title: "Picking up Pessengers",
		type: "pickup",
		point: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 2, kids: 2 },
		luggage: { bags: 5, heavBags: 5 },
	},
	{
		title: "Picking up Pessengers",
		type: "heading",
		point: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 2, kids: 2 },
		luggage: { bags: 5, heavBags: 5 },
	},
	{
		title: "Picking up Pessengers",
		type: "pickup",
		point: 1,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		passengers: { adult: 3, kids: 3 },
		luggage: { bags: 2, heavBags: 2 },
	},
];

export default JobStart
