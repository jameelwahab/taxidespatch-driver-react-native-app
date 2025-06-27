import {View, StyleSheet} from 'react-native';
import RootView from '../../components/RootView';
import {Heading, Regular} from '../../components/Typography';
import {Formik, useFormik} from 'formik';
import MyInputs from '../../components/MyInputs';
import {colors, icons} from '../../utils';
import {IconButton, MyButton} from '../../components/Buttons';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import {useEffect, useState} from 'react';
import {object, string, ref} from 'yup';
import {CHANGE_PASSWORD} from '../../DAL';
import {storage} from '../../functions/mmkv';
import {routes} from '../../navigations/routes';
import MyHeader from '../../components/MyHeader';
import {Flex} from '../../UIComponents/FlexViews';
import {showSuccessToast} from '../../functions/showToast';

const scheme = object().shape({
  old_password: string().required('Old password is required'),
  new_password: string()
    .required('New password is required')
    .min(6, 'Password must be at least 6 characters')
    .max(25, 'Password must be less than 25 characters'),
  confirm_password: string()
    .oneOf(
      [ref('new_password')],
      'New password is not the same as confirm Password',
    )
    .required('Confirm password is required'),
});

const ChangePass = ({navigation}) => {
  const [loading, setLoading] = useState(false);

  const {values, handleChange, handleSubmit, handleBlur, errors, touched} =
    useFormik({
      initialValues: {old_password: '', new_password: '', confirm_password: ''},
      onSubmit: async val => {
        setLoading(true);
        const res = await CHANGE_PASSWORD({
          data: {
            old_password: val.old_password,
            new_password: val.new_password,
            confirm_password: val.confirm_password,
            logout_from: 'other',
          },
          navigation,
        });
        if (res?.code == 200) {
          showSuccessToast('Password changed successfully');
          setLoading(false);
          navigation.goBack(routes.login);
        } else {
          setLoading(false);
        }
      },
      validationSchema: scheme,
    });

  return (
    <RootView paddingHorizontal={0}>
      <View style={__styles.container}>
        <MyHeader
          style={{paddingHorizontal: 10}}
          title="Change your password"
        />
        <Flex flex={1} ph={10}>
          <MyKeyboardAvoidingView>
            <View style={{marginTop: 10}}>
              <MyInputs
                label="Old Password"
                placeholder="**********"
                value={values?.old_password}
                handleChange={handleChange('old_password')}
                onBlur={handleBlur('old_password')}
                style={{width: '100%'}}
                isPassword={true}
                showError={!!errors.old_password && touched.old_password}
                errorMessage={errors.old_password}
              />

              <MyInputs
                label="New Password"
                placeholder="**********"
                value={values?.new_password}
                handleChange={handleChange('new_password')}
                onBlur={handleBlur('new_password')}
                style={{width: '100%'}}
                isPassword={true}
                showError={!!errors.new_password && touched.new_password}
                errorMessage={errors.new_password}
              />

              <MyInputs
                label="Confirm Password"
                placeholder="**********"
                value={values?.confirm_password}
                handleChange={handleChange('confirm_password')}
                onBlur={handleBlur('confirm_password')}
                style={{width: '100%'}}
                isPassword={true}
                showError={
                  !!errors.confirm_password && touched.confirm_password
                }
                errorMessage={errors.confirm_password}
              />

              <MyButton
                loading={loading}
                handlePress={handleSubmit}
                title="Submit"
                style={{marginTop: 30}}
                letterSpacing={3}
              />
            </View>
          </MyKeyboardAvoidingView>
        </Flex>
      </View>
    </RootView>
  );
};

const __styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ChangePass;
