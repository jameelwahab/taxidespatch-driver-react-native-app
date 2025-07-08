import { Alert } from "react-native";

export const showAlertAsync = (title, message, buttons, options) => {
  return new Promise(resolve => {
    const alertButtons = buttons.map(button => ({
      text: button.text,
      style: button.style || 'default',
      onPress: () => resolve(button.text), // Resolve the promise with the button's text
    }));

    Alert.alert(title, message, alertButtons, options);
  });
};