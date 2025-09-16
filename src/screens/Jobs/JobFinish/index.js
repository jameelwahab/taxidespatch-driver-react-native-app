import { KeyboardAvoidingView, View } from 'react-native';
import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView';
import { routes } from '../../../navigations/routes';
import SwipeButton from 'rn-swipe-button';
import { colors, fonts, icons } from '../../../utils';
import { useFormik } from 'formik';
import MyInputs from '../../../components/MyInputs';
import { Description, Regular, Title } from '../../../components/Typography';
import ImageUploader from '../../../components/ImageUploader';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import { object, string } from 'yup';
import { useCallback, useEffect, useState } from 'react';
import MyLoader from '../../../components/MyLoading';
import { showErrorToast, showSuccessToast } from '../../../functions/showToast';
import { UPLOAD_MULTIPLE_IMAGE } from '../../../DAL/upload';
import { COMPLETE_JOBS } from '../../../DAL';
import useBackHandler from '../../../functions/useBackHandler';
import { stopBackgroundLocationTracking } from '../../../functions/watchPosition';
import { useSelector } from 'react-redux';
import { selectCurrLocation } from '../../../redux/reducers/locationSlice';

const JobFinish = ({ navigation, route }) => {
  const { jobId, type, lastPickup, callBack } = route.params;
  const location = useSelector(selectCurrLocation);
  console.log(location.currLocation, 'location____');
  const [loading, setLoading] = useState(false);
  const [finishSwipeAnimDuration, setFinishSwipeAnimDuration] = useState(400);
  const [scrollEnabled, setScrollEnabled] = useState(true);

  let forceResetLastButton = null;
  let forceCompleteCallback = null;
  const scheme = object().shape({
    notes: string().required(
      !!type
        ? 'Please provide notes before marking this job as No Show.'
        : 'Remarks are required',
    ),
  });

  const { handleChange, values, handleSubmit, setFieldValue, errors, touched } =
    useFormik({
      initialValues: { notes: '', imgs: undefined, images: [] },
      validationSchema: scheme,
      onSubmit: async val => {
        setLoading(true);

        try {
          const img_res = val.imgs != undefined ? await uploadImg() : undefined;
          console.log('IMAGES', img_res);

          if (val.imgs != undefined && img_res == undefined) {
            setLoading(false);
            forceResetLastButton();
            return;
          }

          setFieldValue('images', img_res);

          let body = {
            job_id: jobId,
            job_status: !!type ? 'passenger_not_available' : 'completed',
            images: img_res,
            note: val.notes,
          }
          if (location?.currLocation?.latitude && location?.currLocation?.longitude) {
            body['driver_current_location'] = {
              lat: location?.currLocation?.latitude,
              lng: location?.currLocation?.longitude,
            };
          }

          const res = await COMPLETE_JOBS({
            navigation,
            data:body,
          });
          console.log('RESSSSSS------', res.code);
          if (!!res && res.code == 200) {
            stopBackgroundLocationTracking();
            setLoading(false);

            showSuccessToast('Job Completed Successfully');
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: routes.bottomTab,
                },
              ],
            });

            forceResetButtonCallback();
          }
        } catch (e) {
          console.log(e);
          forceResetButtonCallback();
          setLoading(false);
        } finally {
          setLoading(false);
        }
      },
    });

  // async function uploadImg() {
  //   const file = new FormData();
  //   let images = values.imgs[0];
  //   for (let i = 0; i < images.length; i++) {
  //     file.append('file', images[i]);
  //   }
  //   console.log('images', file);

  //   return UPLOAD_MULTIPLE_IMAGE({file})
  //     .then(res => res.path)
  //     .catch(_ => undefined);
  // }
  async function uploadImg() {
    const file = new FormData();

    // Saare images ek hi array me le aao
    const allImages = values.imgs.flat();

    for (let i = 0; i < allImages.length; i++) {
      file.append('file', {
        uri: allImages[i].uri,
        name: allImages[i].name || `image_${i}.jpg`,
        type: allImages[i].type || 'image/jpeg',
      });
    }

    return UPLOAD_MULTIPLE_IMAGE({ file })
      .then(res => res.path)
      .catch(_ => undefined);
  }

  const forceCompleteButtonCallback = useCallback(() => {
    setFinishSwipeAnimDuration(0);
    forceCompleteCallback();
  }, []);

  const forceResetButtonCallback = useCallback(() => {
    forceResetLastButton();
    setInterval(() => setFinishSwipeAnimDuration(400), 1000);
  }, []);

  const swiperBtn = ({ onSwipeStart, onSwipeEnd }) => {
    return (
      <View style={{ marginTop: 50 }}>
        <SwipeButton
          forceReset={reset => {
            forceResetLastButton = reset;
          }}
          forceCompleteSwipe={forceComplete => {
            forceCompleteCallback = forceComplete;
          }}
          onSwipeStart={onSwipeStart}
          railBackgroundColor={colors.secondary}
          finishRemainingSwipeAnimationDuration={finishSwipeAnimDuration}
          shouldResetAfterSuccess={true}
          disableActiveOpacity={true}
          onSwipeSuccess={() => {
            handleSubmit();
            onSwipeEnd();
          }}
          onSwipeFail={onSwipeEnd}
          railStyles={{
            backgroundColor: colors.secondary,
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
            fontFamily: fonts.bold,
          }}
          title={type == 'cancelJob' ? 'Submit' : 'Finish the job'}
        />
      </View>
    );
  };

  const forms = () => {
    return (
      <View>
        <View style={{ marginTop: 15 }}>
          <Title>{!!type ? 'Mark as No Show' : 'Job Feedback'}</Title>
          <Description>
            {type
              ? 'The client did not arrive at the pickup location. Please provide a reason before marking this job as No Show.'
              : 'Please give us your feedback on how it went with this job, so that we can improve your experience in the future.'}
          </Description>
        </View>

        <ImageUploader
          label="Attach Images"
          multiple
          style={{ marginVertical: 10 }}
          // onImageSelected={res => {
          //   setFieldValue(
          //     'imgs',
          //     values.imgs != undefined ? [...values.imgs, res] : [res],
          //   );
          // }}
          onImageSelected={res => {
            // Purani images clear karke sirf nayi set karo
            setFieldValue('imgs', [res]);
          }}

        // onImgAdd={res =>
        //   setFieldValue(
        //     'imgs',
        //     values.imgs != undefined ? [...values.imgs, res] : [res],
        //   )
        // }
        />

        <MyInputs
          label={type == 'cancelJob' ? 'Notes*' : 'Remarks*'}
          value={values.notes}
          placeholder={
            type == 'cancelJob'
              ? 'Enter reason or details...'
              : 'Please write down about your experience'
          }
          handleChange={handleChange('notes')}
          multiline={true}
          textAlignVertical={'top'}
          style={{ height: 150, includeFontPadding: false }}
          showError={!!errors.notes && touched.notes}
          errorMessage={errors.notes}
        />
      </View>
    );
  };

  return (
    <RootView>
      <MyHeader
        title={type == 'cancelJob' ? 'Proof of Visit' : 'Job Finish'}
        style={{ marginHorizontal: -10 }}
        hideBackButton={type != 'cancelJob'}
      />
      <MyKeyboardAvoidingView scrollEnabled={scrollEnabled}>
        {forms()}
        {swiperBtn({
          onSwipeStart: () => setScrollEnabled(false),
          onSwipeEnd: () => setScrollEnabled(true),
        })}
      </MyKeyboardAvoidingView>

      <MyLoader enable={loading} />
    </RootView>
  );
};

export default JobFinish;
