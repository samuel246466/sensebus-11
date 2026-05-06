
import { View, ImageBackground, StyleSheet } from "react-native";

export default function MapBackground() {
  return (
    <View style={styles.container}>
      
      {/*  IMAGEM DO MAPA */}
      <ImageBackground
        source={require("../assets/image/map-bg.png")}
        style={styles.map}
        resizeMode="stretch"
      />

      
      <View style={styles.overlay} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },

  map: {
    ...StyleSheet.absoluteFillObject,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.5)", //  controla a opacidade aqui
  },
});