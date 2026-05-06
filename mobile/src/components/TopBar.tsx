import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function TopBar() {
  return (
    <View style={styles.container}>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingHorizontal: 16,
    paddingTop: 35,
    paddingBottom: -30,

    backgroundColor: "#2E3249",

  zIndex: 9999,       // iOS
  elevation: 9999,    // Android

  },
});