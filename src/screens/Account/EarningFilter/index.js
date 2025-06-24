import { View, Text } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import { MyButton } from '../../../components/Buttons'
import { colors, icons } from '../../../utils'
import MyCalender from '../../../components/MyCalender'
import { Formik } from 'formik'
import dayjs from "dayjs"
import { routes } from '../../../navigations/routes'


const EarningFilter = ({ navigation, route }) => {
	const ref_calender = useRef(null)

	console.log(route.params.filters)

	return (
		<RootView>
			<MyHeader title="Filter" />
			<Flex flex={1}>

				<Formik
					initialValues={{
						startDate: !!route.params.filters.startDate ? dayjs(route.params.filters.startDate).format("YYYY-MM-DD") : "",
						endDate: !!route.params.filters.endDate ? dayjs(route.params.filters.endDate).format("YYYY-MM-DD") : ""
					}}
					onSubmit={() => navigation.goBack()}
				>
					{({ values, handleChange, setFieldValue }) =>
						<>
							<MyInputs
								label={"Start Date"}
								rightIcon={() => icons.calendar(colors.primary)}
								onPress={() => ref_calender.current.openModal(values.startDate, "startDate")}
								value={values.startDate ? dayjs(values.startDate).format("DD-MM-YYYY") : ""}
							/>

							<MyInputs
								label={"End Date"}
								rightIcon={() => icons.calendar(colors.primary)}
								onPress={() => ref_calender.current.openModal(values.endDate, "endDate")}
								value={values.endDate ? dayjs(values.endDate).format("DD-MM-YYYY") : ""}
							/>

							<MyButton title="Apply"
								handlePress={() => {
									navigation.popTo(routes.earnings, { values: values })
								}}
							/>

							<MyCalender
								ref={ref_calender}
								onDateSelected={(date, type) => {
									setFieldValue(type, date);
								}}
							/>

						</>
					}
				</Formik>



			</Flex>

		</RootView>
	)
}

export default EarningFilter
