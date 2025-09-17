import {View, StyleSheet, TouchableOpacity, Image} from 'react-native';
import RootView from '../../components/RootView';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import {Formik, useFormik} from 'formik';
import MyInputs from '../../components/MyInputs';
import {colors, fonts} from '../../utils';
import {MyButton} from '../../components/Buttons';
import {Row} from '../../UIComponents/FlexViews';
import {routes} from '../../navigations/routes';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import {object, string} from 'yup';
import {useEffect, useState} from 'react';
import {LOGIN} from '../../DAL';
import {storage} from '../../functions/mmkv';
import {useDispatch, useSelector} from 'react-redux';
import {setToken, setUserAndToken} from '../../redux/reducers/userSlices';
import {selectSettings} from '../../redux/reducers/settingSlice';
import messaging from '@react-native-firebase/messaging';

let schemeLogin = object().shape({
  email: string()
    .email('Please type the correct email')
    .required('Please enter your email'),
  password: string().required('Please enter your password'),
});

const Login = ({navigation}) => {
  const {privacyURL, termsURL} = useSelector(selectSettings);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const {
    values,
    handleChange,
    handleSubmit,
    handleBlur,
    errors,
    touched,
    setFieldError,
  } = useFormik({
    initialValues: {email: '', password: ''},
    validationSchema: schemeLogin,
    onSubmit: async val => {
      setLoading(true);
      try {
        const fcmToken = await messaging().getToken();
        console.log('Generated FCM Token:', fcmToken);
        const res = await LOGIN({
          data: {email: val.email, password: val.password, fcm_token: fcmToken},
        });
        if (!!res && res?.code == 200) {
          setLoading(false);
          storage.set('token', res.token);
          storage.set('fcm', fcmToken);
          storage.set("user", JSON.stringify(res?.user))
          dispatch(setUserAndToken({user: res.user, token: res.token}));
          navigation.reset({
            index: 0,
            routes: [{name: routes.bottomTab}],
          });
        }
      } catch (e) {
        console.log(e, 'login');
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    const token = storage.getString('token');
    if (!!token && token != '') {
      dispatch(setToken({token}));
      navigation.reset({
        index: 0,
        routes: [{name: routes.bottomTab}],
      });
    }
  }, []);

  return (
    <RootView
      backgroundColor={colors.lightBG}
      statusColor={colors.lightBG}
      barStyle="dark-content">
      <MyKeyboardAvoidingView>
        <View style={__styles.container}>
          <View style={{alignItems: 'center', paddingTop: '10%'}}>
            <Image
              source={require('../../assets/icons/drivericon.png')}
              style={{width: 100, height: 100, resizeMode: 'contain'}}
            />
            <Title color={colors.primary}>Welcome to</Title>
            <Heading fontSize={25}>Cabi Driver</Heading>
          </View>

          <View style={{marginTop: 10}}>
            <MyInputs
              label="Email"
              value={values.email}
              isEmail={true}
              handleChange={handleChange('email')}
              placeholder="Enter your email"
              style={{width: '100%'}}
            />

            {!!errors.email && touched.email && (
              <Regular color={colors.tomato}>{errors.email}</Regular>
            )}

            <MyInputs
              label="Password"
              value={values?.password}
              handleChange={handleChange('password')}
              onBlur={handleBlur('password')}
              placeholder="Enter password"
              isPassword={true}
            />

            {!!errors.password && touched.password && (
              <Regular color={colors.tomato}>{errors.password}</Regular>
            )}
            <Row justifyContent="flex-end">
              <TouchableOpacity
                hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
                onPress={() => navigation.navigate(routes.forgotPass)}
                style={{marginTop: 10}}>
                <Regular fontSize={12} fontFamily="s" color={colors.primary}>
                  Forgot Password?
                </Regular>
              </TouchableOpacity>
            </Row>
            <MyButton
              loading={loading}
              handlePress={handleSubmit}
              title="LOGIN"
              style={{marginTop: 30}}
              letterSpacing={3}
            />

            <View style={{marginTop: '10%', alignItems: 'center'}}>
              <Regular>By logging in, you will agree to our</Regular>
              <Row marginTop={5} alignItems="baseline">
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(routes.webView, {
                      url: termsURL,
                      title: 'Term of Use',
                    })
                  }>
                  <Description color={colors.secondary} underlined>
                    Terms of use
                  </Description>
                </TouchableOpacity>

                <Regular>{' & '}</Regular>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(routes.webView, {
                      url: privacyURL,
                      title: 'Privacy Policy',
                    })
                  }>
                  <Description color={colors.secondary} underlined>
                    Privacy Policy
                  </Description>
                </TouchableOpacity>
              </Row>
            </View>
          </View>
        </View>
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

const __styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    // alignItems: 'center',
    // justifyContent: 'center'
  },
});

export default Login;
