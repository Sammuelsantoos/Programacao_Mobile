import { Path, Rect, Circle } from 'react-native-svg';
import { DecorativeSvg } from './DecorativeSvg';
import { color } from '../../theme/tokens';

const shapes = {
  grid: () => <><Rect x="3" y="3" width="7" height="7" rx="1.5"/><Rect x="14" y="3" width="7" height="7" rx="1.5"/><Rect x="3" y="14" width="7" height="7" rx="1.5"/><Rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  prescription: () => <><Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><Path d="M14 2v6h6M8 13h8M8 17h5"/></>,
  pill: () => <><Path d="M10 3a6 6 0 0 1 8.5 8.5l-7 7A6 6 0 0 1 3 10zM7.5 6.5l10 10"/></>,
  box: () => <><Path d="m21 8-9-5-9 5v9l9 5 9-5zM3 8l9 5 9-5M12 13v9M7.5 5.5l9 5"/></>,
  users: () => <><Path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3a4 4 0 0 1 0 8"/><Circle cx="9" cy="7" r="4"/></>,
  history: () => <><Path d="M3 11a9 9 0 1 1 2.6 7.4M3 4v7h7M12 7v5l3 2"/></>,
  search: () => <><Circle cx="10.5" cy="10.5" r="7"/><Path d="m16 16 5 5"/></>,
  plus: () => <><Path d="M12 5v14M5 12h14"/></>,
  arrow: () => <><Path d="M5 12h14m-5-5 5 5-5 5"/></>,
  back: () => <Path d="M19 12H5m5-5-5 5 5 5" />,
  chevron: () => <><Path d="m9 5 7 7-7 7"/></>,
  down: () => <><Path d="m6 9 6 6 6-6"/></>,
  check: () => <><Path d="m5 12 4 4L19 6"/></>,
  shield: () => <><Path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/><Path d="m8 12 3 3 5-6"/></>,
  clock: () => <><Circle cx="12" cy="12" r="9"/><Path d="M12 7v5l3 2"/></>,
  bell: () => <><Path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  logout: () => <><Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></>,
  scan: () => <><Path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 8v8m4-8v8m3-8v8m3-8v8"/></>,
  filter: (tint: string) => <><Path d="M4 7h16M4 17h16"/><Circle cx="9" cy="7" r="3" fill={tint}/><Circle cx="15" cy="17" r="3" fill={tint}/></>,
  download: () => <><Path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></>,
  edit: () => <><Path d="m16 3 5 5-12 12-6 1 1-6zM13 6l5 5"/></>,
  close: () => <><Path d="m6 6 12 12M6 18 18 6"/></>,
  alert: () => <><Path d="m12 3 10 18H2zM12 9v5M12 17h.01"/></>,
  heart: () => <><Path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></>,
  stethoscope: () => <><Path d="M6 3H4v6a5 5 0 0 0 10 0V3h-2M9 14v2a5 5 0 0 0 10 0v-2"/><Circle cx="19" cy="11" r="3"/></>,
  eye: () => <><Path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><Circle cx="12" cy="12" r="3"/></>,
  calendar: () => <><Rect x="3" y="5" width="18" height="16" rx="2"/><Path d="M16 3v4M8 3v4M3 11h18"/></>,
  lock: () => <><Rect x="4" y="10" width="16" height="11" rx="2"/><Path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
  print: () => <><Path d="M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6z"/></>,
};

export type IconName = keyof typeof shapes;
export function Icon({ name, size = 20, tint = color.blue }: { name: IconName; size?: number; tint?: string }) {
  return <DecorativeSvg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={tint}
    strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    {shapes[name](tint)}
  </DecorativeSvg>;
}

export function LogoMark({ size = 36, dark = false }: { size?: number; dark?: boolean }) {
  return <DecorativeSvg width={size} height={size} viewBox="0 0 40 40">
    <Rect width={40} height={40} rx={11} fill={dark ? '#ffffff22' : '#0052cc'} />
    <Path d="M20 10v20M10 20h20" stroke="white" strokeWidth={6} strokeLinecap="round" />
    <Circle cx={28} cy={12} r={5} fill="#64dfbd" />
  </DecorativeSvg>;
}
