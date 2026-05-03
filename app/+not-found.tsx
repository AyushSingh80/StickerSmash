import { Link, Stack } from "expo-router";
import { text } from "node:stream/consumers";
import { Text, View, StyleSheet } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops not found" }} />
      <View style={styles.container}>
        <Text style={styles.text}>Edit app/index.tsx to edit this screen.</Text>
        <Link href={"/"} style={styles.button}>
          {" "}
          Go to the About Section
        </Link>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: "#25292e",
    alignItems:'center',
    justifyContent:'center'
  },
  text:{
    color: "#fff"
  },
  button:{
    fontSize:20,
    textDecorationLine: 'underline',
    color: "#808080"
  }
});