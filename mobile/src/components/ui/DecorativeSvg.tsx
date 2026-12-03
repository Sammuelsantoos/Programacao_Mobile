import { Platform } from 'react-native';
import Svg, { type SvgProps } from 'react-native-svg';

const accessibility = Platform.OS === 'web' ? { 'aria-hidden': true } : { accessible: false };

export function DecorativeSvg(props: SvgProps) {
  return <Svg {...props} {...accessibility} />;
}
