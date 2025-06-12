import { View, Text, TouchableOpacity, Image, Pressable, Alert, ScrollView, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import RootView from '../../../components/RootView'
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { __styles } from './__styles'
import { colors, fonts, icons } from '../../../utils'
import SwipeButton from 'rn-swipe-button';
import Collapsible from 'react-native-collapsible'

const JobDetail = ({ navigation, route }) => {

	const { type } = route?.params
	const [currPoint, setCurrPoint] = useState("")
	const isLive = type == "live";

	const detailView = (icon, title, value) => {
		return (

			<Row marginTop={10} marginBottom={10} alignItems="center" justifyContent="space-between">
				<Row alignItems="center">
					<Flex style={{}} flex={1} >
						<Description fontSize={12} >{title}</Description>
					</Flex>
					<Regular fontSize={13} fontFamily="B" >{value}</Regular>
				</Row>
			</Row>

		)
	}

	const routeView = (index, isActive = false) => {
		return (
			<View style={{ width: 20, marginLeft: 5, alignItems: "center" }} >
				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0 && !isActive) ? colors.white : colors.icons, flex: 1 }} />

				{icons.location(index != 2 ? "#428D4D" : "#D73131", 15)}

				<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1) && !isActive) ? colors.white : colors.icons, flex: 1 }} />
			</View>
		)
	}

	return (
		<RootView style={{}}>
			<MyHeader title='Job Overview' />
			<Flex flex={1} mt={7}>
				<ScrollView showsVerticalScrollIndicator={false}>

					<Collapsible collapsed={currPoint != ""}>
						<View style={__styles.taskView}>
							{detailView(icons.person, "Reference", "Ava Thompson")}
							{detailView(icons.pound, "Fare", "£250")}
							{detailView(icons.calendar, "Date", "May 25, 2025")}
							{detailView(icons.clock, "Time", "06:30 PM")}
						</View>
					</Collapsible>

					<Flex mt={10}>
					</Flex>
					<Row marginTop={10} >
						<Title>{"Routes"}</Title>
					</Row>

					<Flex mt={5}>
						{taskslist.map((item, index) => {
							return (
								<Row>
									{routeView(index)}
									<Flex flex={1}>
										<Pressable
											style={[__styles.taskView, { padding: 10, backgroundColor: colors.lightBG }]} >

											<Row>
												<Flex style={__styles.leftBox} flex={1}>
													<Flex flex={1}>
														<Regular fontFamily='B'>{item?.time}</Regular>
														{item.type != "drop" &&
															<Description >{item?.date}</Description>
														}
													</Flex>

													{/* <Pressable
                      style={{ height: 20, width: 20, backgroundColor: colors.primaryLight, borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
                      {icons.drag(colors.primary, 18)}
                    </Pressable> */}


												</Flex>
												<Flex flex={3} style={__styles.rightBox} >

													<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>

													{item?.phone &&
														<Flex mt={2}>
															<Row alignItems="center">
																{icons.phoneFilled(undefined, 12)}
																<Flex ml={3}>
																	<Regular fontFamily='B' color={colors.primary} >{item?.phone}</Regular>
																</Flex>
															</Row>
														</Flex>
													}

													<Flex mt={2}>
														<Row>
															<View style={{ marginTop: 3 }}>
																{icons.location(item.type != "drop" ? colors.pickerPointer : colors.dropPointer, 12)}
															</View>
															<Regular style={{ marginLeft: 2 }}>{item?.address}</Regular>
														</Row>
													</Flex>


													<View style={{ marginTop: 3 }}>
														<Row>
															<Row alignItems="center">
																{icons.person(colors.primary, 12)}
																<Flex ml={2}>
																	<Regular fontFamily='M' color={colors.primary}>{item?.person}</Regular>
																</Flex>
															</Row>

															{item?.bags &&
																<Row style={{ marginLeft: 10 }} alignItems="center">
																	{icons.luggage(colors.primary, 12)}
																	<Flex ml={2}>
																		<Regular fontFamily='M' color={colors.primary}>{item?.bags}</Regular>
																	</Flex>
																</Row>
															}
														</Row>
													</View>

												</Flex>
											</Row>
										</Pressable>
									</Flex>
								</Row>
							)
						})}
					</Flex>

				</ScrollView>

				<Flex>
					<View style={{}}>

						<SwipeButton
							railBackgroundColor={colors.primary}
							onSwipeSuccess={() => setCurrPoint(taskslist[0].type)}
							onSwipeFail={() => setCurrPoint("")}
							railStyles={{
								backgroundColor: colors.secondary,
								borderWidth: 0,
							}}
							thumbIconBackgroundColor={colors.lightBG}
							height={50}
							containerStyles={{ paddingVertical: 5, paddingHorizontal: 2 }}
							thumbIconStyles={{
								borderWidth: 0,
							}}
							titleStyles={{
								fontSize: 15,
								color: colors.white,
								includeFontPadding: false,
								fontFamily: fonts.bold
							}}
							title="Start The Job"
						/>
					</View>
				</Flex>
			</Flex>

		</RootView>
	)
}

export default JobDetail

const optionList = () => [
	{
		title: "Edit",
		icon: () => icons.edit2(colors.icon),
		value: 'edit'
	},
	{
		title: "Delete",
		icon: () => icons.trashFilled(colors.icon),
		value: 'delete'
	}
]


const taskslist = [
	{
		type: "pickup",
		person: 2,
		address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
		date: "May 29",
		time: "09:30 PM",
		phone: "+44 20 7123 4567",
		bags: 1,
	},
	{
		type: "pickup",
		person: 1,
		address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
		date: "May 29",
		time: "10:00 PM",
		bags: 3,
	},
	{
		type: "drop",
		person: 2,
		address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
		date: "May 30",
		time: "12:00 PM",
	},

]
