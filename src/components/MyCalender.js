
import { forwardRef, useEffect, useImperativeHandle, useState } from "react"
import { Pressable, View, StyleSheet, TouchableOpacity, FlatList } from "react-native"
import Modal from "react-native-modal"
import dayjs from "dayjs"
import { Regular } from "./Typography"
import { colors, fonts, icons } from "../utils"
import { Calendar } from "react-native-calendars"
import Yearlist from '../assets/data/yearlist.json'

const MyCalender = forwardRef(({ onDateSelected, minimum, maximun }, ref) => {
	const [isVisible, setIsVisible] = useState(false)
	const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
	const [type, setType] = useState("")
	const [showYearView, setShowYearView] = useState(false);
	const [minDate, setMinDate] = useState(!!minimum ? minimum : null);

	const openModal = (date, type = "", minimimDate = undefined, showYear = false) => {
		if (showYear) setShowYearView(true)
		setDate(!!date ? dayjs(date, "DD-MM-YYYY").format("YYYY-MM-DD") : dayjs().format("YYYY-MM-DD"));
		setType(type);
		if (!!minimimDate && !minimum) {
			setMinDate(minimimDate);
		}
		setIsVisible(true)
	}

	const closeModal = () => {
		setShowYearView(false)
		setIsVisible(false);
		setDate(dayjs().format("YYYY-MM-DD"));
	}

	useEffect(() => {
		if (showYearView) {
			let index = Yearlist.findIndex(x => x == dayjs(date).format("YYYY"));

			// setTimeout(() => {
			//   flatlistRef?.current?.scrollToIndex({
			//     index: 100,
			//     animated: false,
			//   });
			// }, 200);

		}
	}, [showYearView])

	useImperativeHandle(ref, () => {
		return {
			openModal
		}
	}, [])

	const headerView = () => {
		return (
			<View style={__styles.headerView}>
				<View style={__styles.titleView}>
					<Regular fontSize={16} fontFamily="b">{dayjs(date).format("MMMM YYYY")}</Regular>
				</View>
				<View style={__styles.arrowBtnsRow}>

					<TouchableOpacity
						onPress={() => setDate((date) => dayjs(date).subtract(1, 'month').format("YYYY-MM-DD"))}
						style={__styles.arrowBtnsView}>
						{icons.backwardArrow()}
					</TouchableOpacity>

					<TouchableOpacity
						onPress={() => setDate((date) => dayjs(date).add(1, 'month').format("YYYY-MM-DD"))}
						style={__styles.arrowBtnsView}>
						{icons.forwardArrow()}
					</TouchableOpacity>

				</View>
			</View>
		)
	}

	const yearslist = () => {
		return (
			<View style={{ flex: 1, marginTop: 10 }} >
				<FlatList
					// ref={flatlistRef}
					data={Yearlist}
					disableVirtualization={true}
					numColumns={4}
					initialNumToRender={200}
					// getItemLayout={(data, index) => (
					//   {length: 40,offset: 40 * (index-4),  index}
					// )}
					// getItemLayout=  (data, index) => {length: number, offset: number, index: number}


					renderItem={({ item }) => (
						<View
							style={{ width: "25%", height: 40, alignItems: "center", justifyContent: "center", }} >
							<Regular fontSize={16}  >{item}</Regular>
						</View>
					)}
				/>
				{/* <ScrollView onScrollEndDrag={event => {
            console.log(event,"event")

            console.log(event.nativeEvent,"layout")
            // console.log('height:', layout.height);
            // console.log('width:', layout.width);
            // console.log('x:', layout.x);
            // console.log('y:', layout.y);
          }} indicatorStyle="white">
          <View
          
           style={{ flexDirection: "row", flexWrap: "wrap" }} >
            {Yearlist.map((x, i) => (
              <View
              
               style={{ width: "25%", height: 40, alignItems: "center", justifyContent: "center", }} >
                <MyText fontSize={16}  >{x}</MyText>
              </View>
            ))}
          </View>
        </ScrollView> */}
			</View>
		)
	}


	const modalCalendar = () => {
		return (
			<Modal
				isVisible={isVisible}
				onBackdropPress={closeModal}
				onBackButtonPress={closeModal}
				useNativeDriverForBackdrop={true}
				animationIn='zoomIn'
				animationOut='zoomOut'
				animationInTiming={300}
				animationOutTiming={300}
				style={{ margin: 10 }}>
				<View style={{ backgroundColor: colors.lightBG, borderRadius: 10, height: 400 }} >
					<View style={{ margin: 10, flex: 1 }}>

						<Pressable
							onPress={closeModal}
							style={{ padding: 5, alignSelf: "flex-end" }}>
							{icons.cross()}
						</Pressable>

						{headerView()}

						{showYearView ?
							yearslist()
							:
							<View style={{ backgroundColor: colors.secondaryVariant, borderRadius: 10, overflow: "hidden" }}>
								<Calendar
									initialDate={date}
									// minDate={!!minDate ? dayjs(minDate).format("YYYY-MM-DD") : undefined}
									// maxDate={!!maximun ? dayjs(maximun).format("YYYY-MM-DD") : undefined}
									// date={date}
									markedDates={{
										[date]: { selected: true }
									}}
									theme={{
										backgroundColor: colors.lightBG,
										calendarBackground: colors.lightBG,
										textSectionTitleColor: colors.primary,
										textSectionTitleDisabledColor: colors.primary,
										selectedDayBackgroundColor: colors.primary,
										selectedDayTextColor: colors.white,
										todayTextColor: colors.primary,
										dayTextColor: colors.text,
										textDisabledColor: colors.inputPlaceholder,
										dotColor: 'blue',

										selectedDotColor: 'blue',
										arrowColor: colors.primary,
										disabledArrowColor: colors.primary,
										monthTextColor: 'white',
										textDayFontSize: 14,
										// textMonthFontSize: 16,
										textDayHeaderFontSize: 12,
										textDayFontFamily: fonts.medium,
										textDayHeaderFontFamily: fonts.regular,
										textMonthFontFamily: fonts.medium,

									}}
									onDayPress={(day) => {
										setIsVisible(false);
										// console.log(day)
										onDateSelected?.(dayjs(day.dateString, "YYYY-MM-DD"), type);
									}}
									renderHeader={() => null}
									hideArrows
								/>
							</View>}


					</View>
				</View>
			</Modal>)
	}

	return (
		<View>
			{modalCalendar()}
		</View>
	)
})

const __styles = StyleSheet.create({
	headerView: {
		flexDirection: "row",
		height: 30,
		alignItems: "center",
		marginHorizontal: 20
	},
	arrowBtnsRow: {
		flexDirection: "row",
		flex: 1,
		justifyContent: "flex-end"
	},
	arrowBtnsView: {
		borderWidth: 1,
		borderColor: colors.primary,
		borderRadius: 5,
		alignItems: "center",
		justifyContent: "center",
		height: 25,
		width: 25,
		marginLeft: 10
	},
})

export default MyCalender

