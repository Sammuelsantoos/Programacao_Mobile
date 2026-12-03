import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './navigation/RootNavigator';
import { layout } from '../theme/styles';
import { color, font } from '../theme/tokens';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    [font.body]: DMSans_400Regular, [font.medium]: DMSans_500Medium,
    [font.strong]: DMSans_700Bold, [font.heading]: Manrope_800ExtraBold,
  });
  return <SafeAreaProvider>
    <StatusBar barStyle="dark-content" />
    {fontsLoaded || fontError ? <RootNavigator /> : <View style={[layout.safe, styles.loading]}><ActivityIndicator color={color.blue} /></View>}
  </SafeAreaProvider>;
}

const styles = StyleSheet.create({
  loading: { alignItems: 'center', justifyContent: 'center', gap: 20 },
});
