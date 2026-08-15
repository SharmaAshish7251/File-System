import { Text, View, StyleSheet } from "react-native";
import Homescreen from "./screen/homescreen";

export default function Index() {
  return (
    <View style={styles.container}>
     <Homescreen />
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
   