import {View, Text, TouchableOpacity} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex} from '../../../UIComponents/FlexViews';
import MyInputs from '../../../components/MyInputs';
import {MyButton} from '../../../components/Buttons';
import {colors, icons} from '../../../utils';
import MyCalender from '../../../components/MyCalender';
import {Formik} from 'formik';
import dayjs from 'dayjs';
import {routes} from '../../../navigations/routes';
import * as Yup from 'yup';
import {Regular} from '../../../components/Typography';

const EarningFilter = ({navigation, route}) => {
  const ref_calender = useRef(null);
  const {from} = route?.params;

  console.log(route.params.filters);
  console.log(from);

  const validationSchema = Yup.object().shape({
    startDate: Yup.date().required('Start date is required'),
    endDate: Yup.date()
      .required('End date is required')
      .min(Yup.ref('startDate'), 'End date must be after start date'),
  });

  return (
    <RootView>
      <MyHeader title="Filter" />
      <Flex flex={1}>
        <Formik
          initialValues={{
            startDate: !!route.params.filters.startDate
              ? dayjs(route.params.filters.startDate).format('YYYY-MM-DD')
              : null,
            endDate: !!route.params.filters.endDate
              ? dayjs(route.params.filters.endDate).format('YYYY-MM-DD')
              : null,
          }}
          validationSchema={validationSchema}
          onSubmit={values => {
            navigation.popTo(
              from == 'payouts' ? routes.payoutsHistory : routes.earnings,
              {values},
            );
          }}>
          {({
            values,
            handleChange,
            setFieldValue,
            errors,
            touched,
            handleSubmit,
          }) => (
            <>
              <MyInputs
                label={'Start Date'}
                placeholder="Enter start date"
                // lableRightView={() => {
                //   if (!!values.startDate) {
                //     return (
                //       <TouchableOpacity
                //         onPress={console.log('clear press')}
                //         hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}>
                //         <Regular color={colors.danger} underlined>
                //           Clear
                //         </Regular>
                //       </TouchableOpacity>
                //     );
                //   }
                // }}
                rightIcon={() => icons.calendar(colors.primary)}
                onPress={() =>
                  ref_calender.current.openModal(undefined, 'startDate')
                }
                value={
                  values.startDate
                    ? dayjs(values.startDate).format('DD-MM-YYYY')
                    : ''
                }
                showError={!!errors.startDate && touched.startDate}
                errorMessage={errors.startDate}
              />

              <MyInputs
                label={'End Date'}
                placeholder="Enter end date"
                // lableRightView={() => {
                //   if (!!values.endDate) {
                //     return (
                //       <TouchableOpacity
                //         style={{zIndex: -1}}
                //         onPress={console.log('clear press')}
                //         hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}>
                //         <Regular color={colors.danger} underlined>
                //           Clear
                //         </Regular>
                //       </TouchableOpacity>
                //     );
                //   }
                // }}
                rightIcon={() => icons.calendar(colors.primary)}
                onPress={() =>
                  ref_calender.current.openModal(undefined, 'endDate')
                }
                value={
                  values.endDate
                    ? dayjs(values.endDate).format('DD-MM-YYYY')
                    : ''
                }
                showError={!!errors.endDate && touched.endDate}
                errorMessage={errors.endDate}
              />

              <MyButton
                title="Apply"
                // handlePress={() => {
                //   navigation.popTo(routes.earnings, {values: values});
                // }}
                handlePress={handleSubmit}
              />

              <MyCalender
                ref={ref_calender}
                onDateSelected={(date, type) => {
                  setFieldValue(type, date);
                }}
              />
            </>
          )}
        </Formik>
      </Flex>
    </RootView>
  );
};

export default EarningFilter;
