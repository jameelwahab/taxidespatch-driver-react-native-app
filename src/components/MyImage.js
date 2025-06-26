import { createImageProgress } from 'react-native-image-progress';
import FastImage from 'react-native-fast-image';
import { colors } from '../utils';
const MyImage = createImageProgress(FastImage);
MyImage.defaultProps.indicatorProps = { color: colors.secondary }
export default MyImage;