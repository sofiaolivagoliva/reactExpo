import { StyleSheet, Text, View } from "react-native";

import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient 
 colors={['#00457d', '#05051f']} 
 style={{ flex: 1 }} 
/>

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
