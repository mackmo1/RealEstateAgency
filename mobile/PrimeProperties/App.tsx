import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native';
import HealthScreen from './src/screens/HealthScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HealthScreen />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
