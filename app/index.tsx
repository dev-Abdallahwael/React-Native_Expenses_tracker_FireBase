import '../global.css';
import { StatusBar } from 'react-native';
import AppStack from '../navigation/Stack';

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      <AppStack />
    </>
  );
}