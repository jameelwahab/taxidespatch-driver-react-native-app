import {colors} from '.';
import {Image} from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export const icons = {
  emptyBox: require('../assets/icons/empty-box.png'),

  johnSmith: (color = undefined, size = 20, radius = 30) => (
    <Image
      source={require('../assets/temp/user.jpg')}
      style={{
        height: size,
        width: size,
        tintColor: color,
        borderRadius: radius,
      }}
    />
  ),
  logo: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/car.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  profile: (size = 20) => (
    <Image
      source={require('../assets/temp/user.jpg')}
      style={{height: size, width: size}}
    />
  ),

  logout: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/logout.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  whatsappImg: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/whatsapp.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  phoneImg: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/phone.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  messageImg: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/comment.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  notification: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/notification.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  chat: (color = '#23D366', size = 18) => (
    <Image
      source={require('../assets/icons/chat2.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  call: (color = '#3791e0', size = 18) => (
    <Image
      source={require('../assets/icons/phone-receiver-silhouette.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  whatsap: (color = undefined, size = 18) => (
    <Image
      source={require('../assets/icons/whatsapp.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  direction: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/direction.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  apple: (color = 'black', size = 20) => (
    <Image
      source={require('../assets/icons/apple-logo.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  google: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/search.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  waze: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/waze.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),

  doubleTap: (color = colors.green, size = 20) => (
    <Image
      source={require('../assets/icons/doubleTap.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  child: (color = colors.icon, size = 20) => (
    <MaterialCommunityIcons name="human-male-child" size={size} color={color} />
  ),
  handBag: (color = colors.icon, size = 20) => (
    <Ionicons name="bag" size={size} color={color} />
  ),
  lock: (color = colors.icon, size = 20) => (
    <Feather name="lock" size={size} color={color} />
  ),
  lock2: (color = colors.icon, size = 20) => (
    <Entypo name="lock" size={size} color={color} />
  ),
  back: (color = colors.icon, size = 20) => (
    <Ionicons name="arrow-back-outline" color={color} size={size} />
  ),
  eyeOpen: (color = colors.icon, size = 20) => (
    <Feather name="eye" size={size} color={color} />
  ),
  eyeClose: (color = colors.icon, size = 20) => (
    <Feather name="eye-off" size={size} color={color} />
  ),
  bell: (color = colors.icon, size = 20) => (
    <Feather name="bell" size={size} color={color} />
  ),
  more: (color = colors.icon, size = 20) => (
    <Feather name="more-horizontal" size={size} color={color} />
  ),
  edit: (color = colors.icon, size = 20) => (
    <Feather name="edit" size={size} color={color} />
  ),
  person: (color = colors.icon, size = 20) => (
    <Ionicons name="person" size={size} color={color} />
  ),
  menu: (color = colors.icon, size = 20) => (
    <Entypo name="menu" size={size} color={color} />
  ),
  message: (color = colors.icon, size = 20) => (
    <Entypo name="message" size={size} color={color} />
  ),
  plus: (color = colors.icon, size = 20) => (
    <MaterialIcons name="add" size={size} color={color} />
  ),
  addUser: (color = colors.icon, size = 20) => (
    <AntDesign name="adduser" size={size} color={color} />
  ),
  plusFill: (color = colors.icon, size = 20) => (
    <AntDesign name="pluscircle" size={size} color={color} />
  ),
  minuFill: (color = colors.icon, size = 20) => (
    <AntDesign name="minuscircle" size={size} color={color} />
  ),
  dollar: (color = colors.icon, size = 20) => (
    <AntDesign name="dollar-circle" size={size} color={color} />
  ),
  fullScreen: (color = colors.icon, size = 14) => (
    <MaterialDesignIcons name="arrow-expand-all" size={size} color={color} />
  ),
  barGraph: (color = colors.icon, size = 20) => (
    <Entypo name="bar-graph" size={size} color={color} />
  ),
  right: (color = colors.icon, size = 20) => (
    <Feather name="chevron-right" size={size} color={color} />
  ),
  right2: (color = colors.icon, size = 20) => (
    <MaterialCommunityIcons name="arrow-right" size={size} color={color} />
  ),
  check: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="check" size={size} color={color} />
  ),
  shield: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="shield-halved" color={color} size={size} />
  ),
  whatsapp: (color = colors.icon, size = 20) => (
    <FontAwesome name="whatsapp" color={color} size={size} />
  ),
  car: (color = colors.icon, size = 20) => (
    <FontAwesome name="car" color={color} size={size} />
  ),
  // usd: (color = colors.icon, size = 20) => (
  //   <FontAwesome name="usd" size={size} color={color} />
  // ),
  // euro: (color = colors.icon, size = 20) => (
  //   <FontAwesome name="euro" size={size} color={color} />
  // ),

  usd: (color = colors.icon, size = 20) => (
    <FontAwesome name="usd" color={color} size={size} />
  ),
  euro: (color = colors.icon, size = 20) => (
    <FontAwesome name="euro" color={color} size={size} />
  ),

  job: (color = colors.icon, size = 20) => (
    <FontAwesome6 name="route" size={size} color={color} />
  ),

  cross: (color = colors.icon, size = 20) => (
    <AntDesign name="close" size={size} color={color} />
  ),
  camera: (color = colors.icon, size = 20) => (
    <Fontisto name="camera" size={size} color={color} />
  ),
  gallery: (color = colors.icon, size = 20) => (
    <Feather name="phone" size={size} color={color} />
  ),
  images: (color = colors.icon, size = 20) => (
    <Ionicons name="images" size={size} color={color} />
  ),
  document: (color = colors.icon, size = 20) => (
    <Ionicons name="document" size={size} color={color} />
  ),
  trashFilled: (color = colors.icon, size = 20) => (
    <Ionicons name="trash" size={size} color={color} />
  ),
  down: (color = colors.icon, size = 20) => (
    <Feather name="arrow-down" size={size} color={color} />
  ),
  down2: (color = colors.icon, size = 20) => (
    <FontAwesome5 name="caret-down" size={size} color={color} />
  ),
  phone: (color = colors.icon, size = 20) => (
    <Feather name="phone" size={size} color={color} />
  ),
  point: (color = colors.icon, size = 20) => (
    <Feather name="map-pin" size={size} color={color} />
  ),
  phoneFilled: (color = colors.icon, size = 20) => (
    <FontAwesome name="phone" size={size} color={color} />
  ),
  clock: (color = colors.icon, size = 20) => {
    return <AntDesign name="clockcircle" color={color} size={size} />;
  },
  calendar: (color = colors.icons, size = 20) => (
    <Ionicons name="calendar-number" color={color} size={size} />
  ),
  location: (color = colors.icons, size = 20) => (
    <Ionicons name="location" color={color} size={size} />
  ),
  locationOutlined: (color = colors.icons, size = 20) => (
    <EvilIcons name="location" color={color} size={size} />
  ),
  home: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="house" color={color} size={size} />
  ),
  edit2: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/edit.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  doubleArrow: (color = colors.icons, size = 20) => (
    <Octicons name="arrow-both" color={color} size={size} />
  ),
  drag: (color = colors.icons, size = 20) => (
    <MaterialIcons name="drag-indicator" color={color} size={size} />
  ),
  // pound: (color = colors.icons, size = 20) => <MaterialIcons name="currency-pound" color={color} size={size} />,
  pound: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/pound.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  copy: (color = colors.icons, size = 20) => (
    <Ionicons name="copy" color={color} size={size} />
  ),
  edit2: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/edit.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  doubleArrow: (color = colors.icons, size = 20) => (
    <Octicons name="arrow-both" color={color} size={size} />
  ),
  drag: (color = colors.icons, size = 20) => (
    <MaterialIcons name="drag-indicator" color={color} size={size} />
  ),
  search: (color = colors.icons, size = 20) => (
    <Feather name="search" color={color} size={size} />
  ),
  card: (color = colors.icons, size = 20) => (
    <AntDesign name="creditcard" color={color} size={size} />
  ),
  checkfill: (color = colors.icons, size = 20) => (
    <AntDesign name="checkcircle" color={color} size={size} />
  ),
  doubleright: (color = colors.icons, size = 20) => (
    <AntDesign name="doubleright" color={color} size={size} />
  ),
  doubleleft: (color = colors.icons, size = 20) => (
    <AntDesign name="doubleleft" color={color} size={size} />
  ),
  done: (color = colors.icons, size = 20) => (
    <MaterialIcons name="done" color={color} size={size} />
  ),
  privacy: (color = colors.icons, size = 20) => (
    <MaterialIcons name="privacy-tip" color={color} size={size} />
  ),
  checkMark: (color = colors.icons, size = 20) => (
    <Ionicons name="checkmark-done" color={color} size={size} />
  ),
  message2: (color = colors.icons, size = 20) => (
    <SimpleLineIcons name="envelope" color={color} size={size} />
  ),
  threeDots: (color = colors.icons, size = 20) => (
    <Entypo name="dots-three-vertical" color={color} size={size} />
  ),
  deadLine: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/deadline.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),
  upload: (color = colors.icons, size = 20) => (
    <Feather name="upload" color={color} size={size} />
  ),
  circle: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="radiobox-blank" color={color} size={size} />
  ),
  circleSelected: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="radiobox-marked" color={color} size={size} />
  ),
  babyseat: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/baby.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  wheelChair: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="wheelchair" color={color} size={size} />
  ),
  money: (color = colors.icons, size = 20) => (
    <FontAwesome6 name="money-check" color={color} size={size} />
  ),
  loading: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="loading" color={color} size={size} />
  ),
  luggage: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/luggage.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  smLuggage: (color = colors.icons, size = 20) => (
    <Image
      source={require('../assets/icons/smLuggage.png')}
      style={{width: size, height: size, tintColor: color}}
    />
  ),

  seat: (color = colors.icons, size = 20) => (
    <MaterialCommunityIcons name="car-seat" color={color} size={size} />
  ),
  forwardArrow: (size = 20, color = colors.primary) => {
    return <Ionicons name="chevron-forward" color={color} size={size} />;
  },
  backwardArrow: (size = 20, color = colors.primary) => {
    return <Ionicons name="chevron-back" color={color} size={size} />;
  },
  cross: (color = colors.icon, size = 20) => {
    return <Ionicons name="close" color={color} size={size} />;
  },

  totalbags: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/suitcase.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  personWithChild: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/withChild.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  details: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/details.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  carSchedule: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/checklist.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  cash: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/images/pound.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  payout: (color = undefined, size = 20) => (
    <Image
      source={require('../assets/icons/atm-machine.png')}
      style={{height: size, width: size, tintColor: color}}
    />
  ),
  filter: (color = colors.icons, size = 20) => (
    <Ionicons name="filter" color={color} size={size} />
  ),
};
