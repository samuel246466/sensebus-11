


import { Pressable, StyleSheet, Image, View } from "react-native";

export default function VoiceFAB({ onPress }: any) {
  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <Pressable
        onPress={onPress}

        // 🔥 só aceita toque REAL dentro do botão
        android_disableSound={true}

        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
      >
        <Image
  source={require("../assets/icons/mic.png")}
//           style={{ width: 520, height: 190, marginRight: 8, marginLeft: 12, marginTop: -20 }}
       resizeMode="contain"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: "center",

    zIndex: 9999,
    elevation: 9999,
  },

  button: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2C3344",

    justifyContent: "center",
    alignItems: "center",
  },

  pressed: {
    opacity: 0.6,
    transform: [{ scale: 0.95 }],
  },

  icon: {
    width: 40,
    height: 40,
    tintColor: "white",
  },
});