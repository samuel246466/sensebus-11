// import { View, StyleSheet } from "react-native";

// export default function BottomBar() {
//   return <View style={styles.bar}/>; 

// }

// const styles = StyleSheet.create({
//   bar: {
//     position: "absolute",
//     bottom: 0,
//     width: "100%",
//     height: 100,

//     backgroundColor: "#2C3344", // cor base

//     borderTopLeftRadius: 0,
//     borderTopRightRadius: 0,

//     elevation: 10,
//   },
// });




// import { View, StyleSheet, Image, TouchableOpacity } from "react-native";

// export default function BottomBar() {
//   return (
//     <View style={styles.bar}>
      
//       {/* BOTÃO DO MAPA */}
//       <TouchableOpacity style={styles.mapButton}>
//         <Image
//           source={require("../assets/icons/map.png")}
//           style={styles.icon}
//           resizeMode="contain"
//         />
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   bar: {
//     position: "absolute",
//     bottom: 0,
//     width: "100%",
//     height: 160,

//     backgroundColor: "#2C3344",

//     borderTopLeftRadius: 0,
//     borderTopRightRadius: 0,

//     elevation: 10,

//     justifyContent: "center",
//     alignItems: "flex-end",
//     paddingHorizontal: 25,
//   },

//   mapButton: {
//     width: 80,
//     height: 200,
//     borderRadius: 25,

//     backgroundColor: "#4e5f7400",

//     justifyContent: "center",
//     alignItems: "center",

//     marginTop: -40,
//   },

//   icon: {
//     width: 60,
//     height: 200,
//     tintColor: "white",
//   },
// });


import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function BottomBar() {
  const router = useRouter();

  const irParaMapa = () => {
    router.push("/mapa"); // 🔥 navega para a tela Mapa
  };

  return (
    <View style={styles.bar}>
      
      {/* BOTÃO DO MAPA */}
      <TouchableOpacity 
        style={styles.mapButton}
        onPress={irParaMapa} // 🔥 AQUI É A CONEXÃO
      >
        <Image
          source={require("../assets/icons/map.png")}
          style={styles.icon}
          resizeMode="contain"
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 160,

    backgroundColor: "#2C3344",

    elevation: 10,

    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 25,
  },

  mapButton: {
    width: 80,
    height: 200,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -40,
  },

  icon: {
    width: 60,
    height: 200,
    tintColor: "white",
  },
});