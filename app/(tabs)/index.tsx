import { View, Text, StyleSheet } from 'react-native';
import { ThemeProvider } from '../themes';

export default function Tab() {
  return (
    <ThemeProvider>
    <View style={styles.container}>
      <Text> Home Screen</Text>
    </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
