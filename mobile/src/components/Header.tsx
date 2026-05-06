
import { View, Text, StyleSheet, Image } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
    

      <View style={{ flexDirection: "row", alignItems: "center" }}>
  <Image
    source={require("../assets/icons/logo.png")}
    style={{ width: 60, height: 60, marginRight: 8 }}
    resizeMode="contain"
  />

  <Image
    source={require("../assets/icons/title.png")}
    style={{ width: 150, height: 80 }}
    resizeMode="contain"
  />
</View>

<Image
  source={require("../assets/icons/gear.png")}
  style={{ width: 80, height: 80, marginLeft: 80, marginTop: -4 }}
/>

      {/*  CONFIG */}
      <Image
        source={require("../assets/icons/gear.png")}
        style={{ width: 80, height: 80, marginLeft: 80, marginTop: -80 }}
      />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    //marginBottom: 20,
  },
  logo: {
    fontWeight: "bold",
    fontSize: 18,
  },
  icon: {
    fontSize: 18,
  },
});