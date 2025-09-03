import RootView from '../../../components/RootView.js';
import MyHeader from '../../../components/MyHeader.js';
import WebView from 'react-native-webview';
import {View} from 'react-native';
import {colors} from '../../../utils/colors.js';

const WebViewScreen = ({navigation, route}) => {
  const title = route.params?.title || 'Web View Screen';
  const data = route.params?.data || '';
  const url = route.params?.url || '';

  return (
    <RootView paddingHorizontal={0}>
      <View paddingHorizontal={10}>
        <MyHeader title={title || 'Web View Screen'} />
      </View>
      <View style={{flex: 1}}>
        <WebView
          style={{flex: 1, backgroundColor: colors.lightBG}}
          source={{uri: url}}
        />
      </View>
    </RootView>
  );
};

export default WebViewScreen;
