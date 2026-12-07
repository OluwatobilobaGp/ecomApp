import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Greeting from './src/component/Greeting';


export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Hello, World! This is my App

      </Text>
      <Greeting name="Oluwatobiloba" age={16} />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fc0c0c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    color: '#fff'
  }
});
