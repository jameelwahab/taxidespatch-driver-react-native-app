import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyInputs from '../../../components/MyInputs';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import {useFormik} from 'formik';
import ImageUploader from '../../../components/ImageUploader';
import {object, string} from 'yup';
import {MyButton} from '../../../components/Buttons';
import isArray from '../../../functions/isArray';
import {UPLOAD_MULTIPLE_IMAGE} from '../../../DAL/upload';
import {UPDATE_JOB_FEEDBACK} from '../../../DAL/driver';
import MyLoader from '../../../components/MyLoading';

const EditDriverRemarks = ({navigation, route}) => {
  const {job, callBack} = route?.params;
  console.log(callBack, 'callback______');
  const [loading, setLoading] = useState(false);

  const scheme = object().shape({
    notes: string().required('Notes are required'),
  });
  const {values, handleChange, handleSubmit, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        notes: job?.feedback?.note || '',
        imgs: job?.feedback?.images || [],
      },
      validationSchema: scheme,
      onSubmit: async val => {
        // console.log(val, 'val____');
        setLoading(true);

        let imagesToUpload = [];
        let alreadyUploadImages = [];
        if (isArray(val.imgs)) {
          val.imgs.forEach(element => {
            if (element?.uri) {
              imagesToUpload.push(element);
            } else {
              alreadyUploadImages.push(element);
            }
          });
        }

        if (isArray(imagesToUpload)) {
          let uploadedImages = await uploadImg(imagesToUpload);
          console.log(uploadedImages, 'uploadedImages');
          alreadyUploadImages = [...alreadyUploadImages, ...uploadedImages];
        }

        console.log(alreadyUploadImages, 'alreadyUploadImages');

        // console.log('IMAGES', img_res);
        let body = {
          images: alreadyUploadImages,
          note: val.notes,
        };
        try {
          let res = await UPDATE_JOB_FEEDBACK({
            navigation,
            fedId: job?.feedback?._id,
            data: body,
          });
          if (res.code == 200) {
            if (callBack) {
              callBack(callBack);
            }
            navigation.goBack();
          }
        } finally {
          setLoading(false);
        }
      },
    });

  async function uploadImg(imagesToUpload) {
    const file = new FormData();

    // Saare images ek hi array me le aao

    imagesToUpload.forEach(img => {
      file.append('file', {
        uri: img.uri,
        name: img.name,
        type: img.type,
      });
    });

    let resp = await UPLOAD_MULTIPLE_IMAGE({file});
    if (resp.code == 200) {
      return resp.path;
    }
  }
  return (
    <RootView>
      <MyHeader title="Edit Remarks" />
      <MyKeyboardAvoidingView scrollEnabled>
        <ImageUploader
          defaultImg={isArray(values?.imgs) ? values?.imgs : null}
          multiple={true}
          style={{marginVertical: 10}}
          onImageSelected={res => {
            setFieldValue('imgs', res);
          }}
        />
        <MyInputs
          label="Notes*"
          value={values.notes}
          placeholder={'Enter reason or details...'}
          handleChange={handleChange('notes')}
          multiline={true}
          textAlignVertical={'top'}
          style={{height: 150, includeFontPadding: false}}
          showError={!!errors.notes && touched.notes}
          errorMessage={errors.notes}
        />
        <MyButton
          title="Submit"
          handlePress={handleSubmit}
          style={{marginTop: 60}}
          //   loading={loading}
        />
        <MyLoader enable={loading} />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default EditDriverRemarks;

const styles = StyleSheet.create({});
