import { Animated, Pressable, ScrollView, StyleSheet, View, useAnimatedValue, } from 'react-native'
import React, { useEffect } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { colors, fonts, icons } from '../../../utils'
import SwipeButton from 'rn-swipe-button';
import { Description, Regular, Title } from '../../../components/Typography'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { routes } from '../../../navigations/routes'
import CircaleIconView from '../../../components/CircleIconView'

const JobDetail = ({ navigation, route }) => {
	const { item, type } = route.params
	const fadeRepeat = useAnimatedValue(0);
	const iconAnimate = useAnimatedValue(0);


	const alphabets = [
		'A', 'B', 'C', 'D', 'E', 'F', 'G',
		'H', 'I', 'J', 'K', 'L', 'M', 'N',
		'O', 'P', 'Q', 'R', 'S', 'T', 'U',
		'V', 'W', 'X', 'Y', 'Z'
	]

	const cycleAnimate = () => {
		Animated.sequence([
			Animated.timing(fadeRepeat, {
				toValue: 1,
				duration: 1000,
				useNativeDriver: true,
			}),
			Animated.timing(fadeRepeat, {
				toValue: 0,
				duration: 1000,
				useNativeDriver: true,
			})
		]).start(() => {
			cycleAnimate();
		});
	}

	const forwardAnimate = () => {
		Animated.sequence([
			Animated.timing(iconAnimate, {
				toValue: 5,
				duration: 1000,
				useNativeDriver: true,
			}),
			Animated.timing(iconAnimate, {
				toValue: 0,
				duration: 1000,
				useNativeDriver: true,
			}),
		]).start(() => {
			forwardAnimate();
		})
	}

	useEffect(() => {
		cycleAnimate()
		forwardAnimate()
	}, [])

	const swipeBtn = () => {
		if (type == undefined || type == "upcoming") return
		return (
			<View style={{ marginTop: "auto" }}>
				<SwipeButton
					shouldResetAfterSuccess={true}
					disableActiveOpacity={true}
					railBackgroundColor={colors.pickerPointer}
					onSwipeSuccess={() => navigation.navigate(routes.jobStart, { item })}
					railStyles={{
						backgroundColor: colors.pickerPointer,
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
					thumbIconComponent={() =>
						<Animated.View style={{ transform: [{ translateX: iconAnimate }] }}>
							{icons.doubleright(colors.pickerPointer, 17)}
						</Animated.View>
					}
					thumbIconStyles={{
						borderWidth: 0,
					}}
					titleComponent={() =>
						<Animated.View style={{ opacity: fadeRepeat }}>
							<Regular color={colors.white} fontSize={15} fontFamily="b">Start the job</Regular>
						</Animated.View>
					}
				/>
			</View>
		)
	}

	const jobStatus = () => {
		return (
			<Flex mt={10}>
				<Regular fontSize={12} fontFamily="B" >{"Status"}</Regular>
				<View style={{ alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 1, backgroundColor: statusColors["live"]?.bg, borderRadius: 10 }}>
					<Description style={{ textTransform: "capitalize" }} fontFamily='B' color={statusColors["live"]?.text} >{"Live"}</Description>
				</View>
			</Flex>
		)
	}


	const detailView = (icon, title, value) => {
		return (
			<Row marginTop={10} alignItems="center">
				<Flex mt={0} ml={0}  >
					<Regular fontSize={12} fontFamily="B" >{title}</Regular>
					<Description fontSize={12} >{value}</Description>
				</Flex>
			</Row>
		)
	}


	const routeView = (item, index,) => {
		return (
			<View style={{ width: 20, marginRight: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0) ? colors.icons : colors.icons, flex: 1 }} />
				<View style={{ width: 20, height: 20, backgroundColor: item?.type == "pickup" ? "#428D4D" : "#D73131", borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
					<Regular fontSize={13}
						color={colors.white}
						fontFamily='B' >
						{alphabets[index]}
					</Regular>
				</View>
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1)) ? colors.white : colors.icons, flex: 1 }} />
			</View>
		)
	}


	return (
		<RootView>
			<MyHeader title='Job Overview' />

			<Flex flex={1} mt={7}>
				<ScrollView showsVerticalScrollIndicator={false}>
					{/* <Title>{"Ava Thompson"}</Title> */}
					<View style={__styles.taskView}>
						<Title fontSize={20} color={colors.primary} >{"Ava Thompson"}</Title>
						<Row marginTop={5} alignItems="center">
							<Row alignItems="center">
								<CircaleIconView
									icon={() => icons.calendar(colors.secondary, 15)}
									color={colors.secondary}
									size={25}
								/>
								<Flex ml={3}>
									<Regular>{"May 25, 2025"}</Regular>
								</Flex>
							</Row>

							<Row style={{ marginLeft: 20 }} >
								{}
								<CircaleIconView
									icon={() => icons.clock(colors.secondary, 15)}
									color={colors.secondary}
									size={25}
								/>
								<Flex ml={3}>
									<Regular>{"06:30 PM"}</Regular>
								</Flex>
							</Row>
						</Row>

						<Row marginTop={5}>
							<Flex flex={1}>
								{detailView(icons.pound, "Job Fare (£)", "250")}
							</Flex>
							<Flex flex={1}>
								{detailView(icons.pound, "Car Type", "Executive")}
							</Flex>
						</Row>
						<Row marginTop={5}>
							<Flex flex={1}>
								{detailView(icons.pound, "Driver's Fare (£)", "150")}
							</Flex>
							<Flex flex={1}>
								{jobStatus()}
							</Flex>
						</Row>

						{detailView(icons.pound, "Payment Type", "Cash")}
						{detailView(icons.pound, "Detail", "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.")}



					</View>

					<Row marginTop={15} paddingHorizontal={10}>
						<Title color={colors.primary}>{"Routes"}</Title>
					</Row>
					<Flex mt={5}>
						{taskslist.map((item, index) => {
							return (
								<Row key={index}>
									{routeView(item, index)}
									<Flex flex={1}>
										<Pressable
											style={[__styles.taskView, { padding: 10 }]} >

											<Row>
												<Flex flex={3} style={__styles.rightBox} >
													<Row>
														<Flex flex={1}>
															<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>
														</Flex>

														{item.type != "drop" &&
															<Regular color={colors.secondary} fontFamily='B'>{item?.date + ","}</Regular>
														}
														<Flex ml={5}>
															<Regular color={colors.secondary} fontFamily='B'>{item?.time}</Regular>
														</Flex>

													</Row>

													<Flex mt={2}>
														<Row>
															<View style={{ marginTop: 2 }}>
																{icons.location(item.type != "drop" ? colors.pickerPointer : colors.dropPointer, 14)}
															</View>
															<Regular fontSize={14} style={{ marginLeft: 2 }}>{item?.address}</Regular>
														</Row>
													</Flex>




													<View style={{ marginTop: 3 }}>


														<Row>


															<Flex flex={1}>
																{item?.phone &&
																	<Flex mt={2}>
																		<Row style={{ marginRight: 10 }} alignItems="center">
																			<CircaleIconView
																				icon={() => icons.phoneFilled(colors.primary, 10)}
																				color={colors.primary}
																				size={18}
																			/>
																			<Flex ml={3}>
																				<Regular fontFamily='M' color={colors.primary}>{item?.phone}</Regular>
																			</Flex>
																		</Row>
																	</Flex>
																}
															</Flex>

															{item.type != "drop" && <>

																{item?.person &&
																	<Row alignItems="center">
																		<CircaleIconView
																			icon={() => icons.person(colors.secondary, 10)}
																			color={colors.secondary}
																			size={18}
																		/>
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{item?.person}</Regular>
																		</Flex>
																	</Row>}

																{item?.bags &&
																	<Row style={{ marginLeft: 10 }} alignItems="center">
																		<CircaleIconView
																			icon={() => icons.luggage(colors.dropPointer, 10)}
																			color={colors.dropPointer}
																			size={18}
																		/>
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{item?.bags}</Regular>
																		</Flex>
																	</Row>
																}

																{item?.handBag &&
																	<Row style={{ marginLeft: 10 }} alignItems="center">
																		<CircaleIconView
																			icon={() => icons.handBag(colors.dropPointer, 10)}
																			color={colors.dropPointer}
																			size={18}
																		/>
																		<Flex ml={2}>
																			<Regular fontFamily='M' color={colors.primary}>{1}</Regular>
																		</Flex>
																	</Row>}
															</>}
														</Row>
													</View>

													{item?.note &&
														<View style={{ marginTop: 3 }}>
															<Regular><Regular fontFamily='B' color={colors.primary}>Note: </Regular>{item?.note}</Regular>
														</View>}
												</Flex>
											</Row>
										</Pressable>
									</Flex>
								</Row>
							)
						})}
					</Flex>
				</ScrollView>
			</Flex>
			{swipeBtn()}
		</RootView>
	)
}

export default JobDetail

const __styles = StyleSheet.create({
	addView: {
		backgroundColor: colors.primary,
		borderRadius: 20,
		height: 40,
		alignItems: "center",
		justifyContent: "center",
		flexDirection: "row",
		marginTop: 5
	},

	taskView: {
		// backgroundColor: "#F3DD69",
		backgroundColor: colors.white,
		padding: 10,

		borderRadius: 10,


		// marginTop: 10,
		marginBottom: 10,
		marginTop: 5,
	},
	chip: {
		// borderWidth: 1,
		// borderColor: colors.primary,
		alignSelf: "flex-start",
		borderRadius: 30,
		marginRight: 15
		// paddingHorizontal: 10,
		// paddingVertical: 2,
		// backgroundColor: colors.primary

	},

	profile_container: {
		// backgroundColor: "#F3DD69",
		// marginHorizontal: 10,

		backgroundColor: colors.lightBG,
		padding: 10,
		// marginHorizontal: 10,

		borderRadius: 10,
		borderWidth: 1,
		borderColor: colors.primary + "22",

		// marginTop: 15
		// marginTop: 5
	},
})



const taskslist = [
	{
		type: "pickup",
		person: 2,
		child: 1,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 20 7123 4567",
		bags: 1,
		handBag: 1,
	},
	{
		type: "pickup",
		person: 1,
		child: 0,
		address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
		date: "May 29",
		time: "10:00 PM",
		bags: 3,
		handBag: 0,
		note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
	},
	{
		type: "drop",
		person: 2,
		address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
		date: "May 30",
		time: "12:00 PM",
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
