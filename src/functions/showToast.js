import Toast from 'react-native-toast-message';

const showSuccessToast = (body, title = '') => {
  Toast.hide();
  setTimeout(() => {
    Toast.show({
      type: 'success',
      text1: !!title ? title : body,
      text2: !!title ? body : undefined,
      autoHide: true,
      visibilityTime: 3000,
      topOffset: 50,
    });
  }, 150);
};

const showErrorToast = ({body, title = 'Error'}) => {
  Toast.hide();
  setTimeout(() => {
    Toast.show({
      type: 'error',
      text1: title,
      text2: body,
      autoHide: true,
      visibilityTime: 3000,
      topOffset: 50,
    });
  }, 150);
};

const showInfoToast = (body, title = 'Alert') => {
  Toast.hide();
  setTimeout(() => {
    Toast.show({
      type: 'info',
      text1: title,
      text2: body,
      autoHide: true,
      visibilityTime: 3000,
      topOffset: 50,
    });
  }, 150);
};

const showToastCustom = ({body, title = '', bgColor}) => {
  Toast.hide();
  setTimeout(() => {
    Toast.show({
      text1: title,
      text2: body,
      type: 'custom',
      autoHide: true,
      visibilityTime: 3000,
      topOffset: 50,
      props: {bgColor},
    });
  }, 150);
};

export {showToastCustom, showSuccessToast, showErrorToast, showInfoToast};
