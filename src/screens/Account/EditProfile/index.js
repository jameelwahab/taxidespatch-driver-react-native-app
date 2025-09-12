import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView';
import {
  Alert,
  BackHandler,
  Image,
  Pressable,
  TouchableOpacity,
  View,
  VirtualizedList,
} from 'react-native';
import {IMG_URL, colors, icons} from '../../../utils';
import {IconButton} from '../../../components/Buttons';
import {useEffect, useRef, useState} from 'react';
import ImageSelector from '../../../components/ImageSelector';
import {MyButton} from '../../../components/Buttons';
import {useFormik} from 'formik';
import {formRatioBtn} from '../../../components/Buttons';
import MyCalender from '../../../components/MyCalender';
import MyInputs from '../../../components/MyInputs';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import dayjs from 'dayjs';
import {storage} from '../../../functions/mmkv';
import {Regular, Title} from '../../../components/Typography';
import {UPLOAD_SINGAL_IMAGE} from '../../../DAL/upload';
import {UPDATE_THE_DRIVER} from '../../../DAL';
import {routes} from '../../../navigations/routes';
import {object, string, ref, date} from 'yup';
import {useDispatch, useSelector} from 'react-redux';
import {selectUser, setUser} from '../../../redux/reducers/userSlices';
import PhoneInput from '../../../components/PhoneInput';
import getPhoneNumberAnditsCounrtyCode from '../../../functions/getPhoneNumberAnditsCounrtyCode';
import validatePhoneNumber from '../../../functions/validatePhoneNumber';
import FastImage from 'react-native-fast-image';

const scheme = object().shape({
  first_name: string().required('Please enter your first name'),
  last_name: string().required('Please enter your last name'),
  gender: string().required('Please select your gender'),
  contact_number: string().test(
    'is-valid-phone-number',
    'Please enter a valid phone number',
    (value, param) => {
      if (!value) return false;
      return validatePhoneNumber(value, param?.parent?.countryCode);
    },
  ),
  date_of_birth: date().required('Please add your date of birth'),
  address: string().required('Please enter your address'),
});

const EditProfile = ({navigation}) => {
  const [showCameraModel, setShowCameraModel] = useState(false);
  const ref_calender = useRef(null);
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(selectUser);
  const dispatch = useDispatch();

  const {
    values,
    handleChange,
    setFieldValue,
    handleSubmit,
    errors,
    touched,
    dirty,
    isValid,
  } = useFormik({
    // initialValues: {
    //   image: undefined,
    //   first_name: '',
    //   last_name: '',
    //   gender: '',
    //   countryCode: '',
    //   contact_number: '',
    //   date_of_birth: '',
    //   address: '',
    // },
    initialValues: {
      image: user?.image ?? undefined,
      first_name: user?.first_name ?? '',
      last_name: user?.last_name ?? '',
      gender: user?.gender ?? '',
      countryCode:
        getPhoneNumberAnditsCounrtyCode(user?.contact_number)?.country
          ?.dial_code ?? '',
      contact_number:
        getPhoneNumberAnditsCounrtyCode(user?.contact_number)?.phone ?? '',
      date_of_birth: user?.date_of_birth ?? '',
      address: user?.address ?? '',
    },

    validationSchema: () => {
      if (dirty) {
        return scheme;
      }
      return object();
    },
    // onSubmit: async val => {
    //   setLoading(true);
    //   const img_res =
    //     values.image == undefined || typeof values.image == 'string'
    //       ? 'true'
    //       : await uploadImg();

    //   if (typeof img_res == 'string') {
    //     const res = await UPDATE_THE_DRIVER({
    //       data: {
    //         image: img_res == 'true' ? values.image : img_res,
    //         first_name: val.first_name,
    //         last_name: val.last_name,
    //         gender: val.gender.toLowerCase(),
    //         contact_number: val.countryCode + val.contact_number,
    //         date_of_birth: dayjs(val.date_of_birth).format('YYYY-MM-DD'),
    //         address: val.address,
    //       },
    //     });
    //     if (!!res && res.code == 200) {
    //       storage.delete('user');
    //       dispatch(setUser({user: res.driver}));
    //       navigation.goBack();
    //     }
    //   }

    //   setLoading(false);
    // },
    onSubmit: async val => {
      setLoading(true);
      try {
        const img_res =
          values.image === undefined || typeof values.image === 'string'
            ? values.image || 'true'
            : await uploadImg();

        if (typeof img_res === 'string') {
          const res = await UPDATE_THE_DRIVER({
            data: {
              image: img_res === 'true' ? values.image : img_res,
              first_name: val.first_name,
              last_name: val.last_name,
              gender: val.gender.toLowerCase(),
              contact_number: val.countryCode + val.contact_number,
              date_of_birth: dayjs(val.date_of_birth).format('YYYY-MM-DD'),
              address: val.address,
            },
          });

          if (!!res && res.code === 200) {
            storage.delete('user');
            dispatch(setUser({user: res.driver}));
            navigation.goBack();
          }
        }
      } catch (error) {
        console.error('An error occurred during profile update:', error);
      } finally {
        setLoading(false);
      }
    },
  });

  const backButtonPress = () => {
    console.log('Back button press_____');
    if (dirty) {
      Alert.alert(
        'Discard changes?',
        'You have unsaved changes. Are you sure you want to go back?',
        [
          {text: 'Go back', onPress: () => navigation.goBack()},
          {
            text: 'Save',
            onPress: () => handleSubmit(),
          },
        ],
      );
    } else {
      navigation.goBack();
    }
  };

  const uploadImg = async () => {
    const file = new FormData();
    file.append('file', values.image);
    return UPLOAD_SINGAL_IMAGE({file})
      .then(res => res.path)
      .catch(_ => undefined);
  };

  // useEffect(() => {
  //   for (const [key, value] of Object.entries(user)) {
  //     console.log(value, 'value');
  //     if (key == 'contact_number') {
  //       let {phone, country} = getPhoneNumberAnditsCounrtyCode(value);
  //       setFieldValue('contact_number', phone);
  //       setFieldValue('countryCode', country?.dial_code);
  //     } else {
  //       setFieldValue(key, value);
  //     }
  //   }
  // }, []);

  useEffect(() => {
    const backAction = () => {
      if (dirty) {
        Alert.alert(
          'Discard changes?',
          'You have unsaved changes. Are you sure you want to go back?',
          [
            {text: 'Go back', onPress: () => navigation.goBack()},
            {
              text: 'Save',
              onPress: () => handleSubmit(),
            },
          ],
        );
        return true;
      }

      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [dirty, navigation]);

  const headerView = () => {
    function imgCheck() {
      return typeof values.image == 'string'
        ? IMG_URL + values.image
        : values.image.uri;
    }
    return (
      <View
        style={{alignItems: 'center', justifyContent: 'center', marginTop: 20}}>
        <View style={{borderRadius: 100}}>
          {!!values.image ? (
            <Pressable>
              <FastImage
                source={{uri: imgCheck()}}
                style={{height: 80, width: 80, borderRadius: 100}}
              />
            </Pressable>
          ) : (
            <View
              style={{
                height: 80,
                width: 80,
                borderRadius: 100,
                backgroundColor: colors.secondary + '50',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Title fontSize={30}>
                {values.first_name[0] + values.last_name[0]}
              </Title>
            </View>
          )}
          <IconButton
            handlePress={() => setShowCameraModel(true)}
            icon={() => icons.edit2(undefined, 15)}
            color={colors.lightBG}
            style={{position: 'absolute', right: 0, bottom: 0}}
            size={25}
          />
        </View>
      </View>
    );
  };

  const formsView = () => {
    return (
      <View style={{}}>
        <MyInputs
          label="First Name"
          value={values.first_name}
          placeholder="John"
          handleChange={handleChange('first_name')}
          errorMessage={errors.first_name}
          showError={touched.first_name && errors.first_name}
        />

        <MyInputs
          label="Last Name"
          placeholder="smith"
          value={values.last_name}
          handleChange={handleChange('last_name')}
          errorMessage={errors.last_name}
          showError={touched.last_name && errors.last_name}
        />

        {formRatioBtn({
          title: 'Gender',
          list: ['Male', 'Female'],
          selected: values.gender,
          handleSelect: el => setFieldValue('gender', el),
          style: {marginBottom: -10},
        })}

        <MyCalender
          ref={ref_calender}
          onDateSelected={(date, type) => setFieldValue(type, date)}
        />

        <MyInputs
          label="Date of Birth"
          placeholder="10/10/2025"
          value={dayjs(values.date_of_birth).format('MMM DD, YYYY')}
          onPress={() =>
            ref_calender.current.openModal(
              dayjs(values.date_of_birth).format('DD-MM-YYYY'),
              'date_of_birth',
            )
          }
          rightIcon={() => icons.calendar()}
          errorMessage={errors.date_of_birth}
          showError={touched.date_of_birth && errors.date_of_birth}
        />

        <PhoneInput
          label="Contact Number"
          placeholder="Your number"
          isNumber={true}
          value={values.contact_number}
          handleChange={handleChange('contact_number')}
          onCountryChange={handleChange('countryCode')}
          defaultCountryCode={values.countryCode}
          showError={touched.contact_number && errors.contact_number}
          errorMessage={errors.contact_number}
        />

        <MyInputs
          label="Address"
          placeholder="Some place only you know"
          value={values.address}
          handleChange={handleChange('address')}
          errorMessage={errors.address}
          showError={touched.address && errors.address}
        />
      </View>
    );
  };

  return (
    <RootView>
      <MyHeader title="Edit Profile" handleBackPress={backButtonPress} />
      <MyKeyboardAvoidingView scrollEnabled>
        {headerView()}
        {formsView()}
        <MyButton loading={loading} title="Save" handlePress={handleSubmit} />
      </MyKeyboardAvoidingView>
      <ImageSelector
        isVisible={showCameraModel}
        closeModal={() => setShowCameraModel(false)}
        onImagePicked={res => setFieldValue('image', res)}
      />
    </RootView>
  );
};

export default EditProfile;
