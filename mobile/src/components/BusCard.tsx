// import { View, Text, StyleSheet, Image } from "react-native";

// export default function BusCard({ linha, destino }: any) {
// return (
//   <View style={styles.container}>
//     {/* ÍCONE */}
//     <Image
//       source={require("../assets/icons/bus.png")}
//       style={styles.busIcon}
//     />

//     {/*  LINHA VERTICAL */}
//     <View style={styles.divider} />

//     {/* INFO */}
//     <View style={styles.info}>
//       <View style={styles.topRow}>
//        <Text style={styles.linha}>{linha}</Text>
//        <Text style={styles.destino}>{destino}</Text>
// </View>
//       <View style={styles.metaRow}>
//         <View style={styles.metaItem}>
//           <Image
//             source={require("../assets/icons/clock.png")}
//             style={styles.metaIcon}
//           />
//           <Text style={styles.metaText}>10 min</Text>
//         </View>

//         <View style={styles.metaItem}>
//           <Image
//             source={require("../assets/icons/map.png")}
//             style={styles.metaIcon}
//           />
//           <Text style={styles.metaText}>5 Paradas</Text>
//         </View>
//       </View>
//     </View>
//   </View>
// );
// } 

// 

// import { View, Text, StyleSheet, Image } from "react-native";

// type Props = {
//   linha: string;
//   destino: string;
//   tempo: number;
//   paradas: number;
// };

// export default function BusCard({ linha, destino, tempo, paradas }: Props) {
//   return (
//     <View style={styles.container}>
//       {/* ÍCONE */}
//       <Image
//         source={require("../assets/icons/bus.png")}
//         style={styles.busIcon}
//       />

//       {/* DIVISOR */}
//       <View style={styles.divider} />

//       {/* INFO */}
//       <View style={styles.info}>
//         {/* LINHA + DESTINO */}
//         <View style={styles.topRow}>
//           <Text style={styles.linha}>{linha}</Text>
//           <Text style={styles.destino} numberOfLines={1}>
//             {destino}
//           </Text>
//         </View>

//         {/* META INFO */}
//         <View style={styles.metaRow}>
//           {/* TEMPO */}
//           <View style={styles.metaItem}>
//             <Image
//               source={require("../assets/icons/clock.png")}
//               style={styles.metaIcon}
//             />
//             <Text style={styles.metaText}>
//               {tempo <= 0 ? "Agora" : `${tempo} min`}
//             </Text>
//           </View>

//           {/* PARADAS */}
//           <View style={styles.metaItem}>
//             <Image
//               source={require("../assets/icons/map.png")}
//               style={styles.metaIcon}
//             />
//             <Text style={styles.metaText}>
//               {paradas <= 0
//                 ? "0 paradas"
//                 : paradas === 1
//                 ? "1 parada"
//                 : `${paradas} paradas`}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "#32384D",
//     padding: 14,
//     borderRadius: 20,
//     marginTop: 10,
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   busIcon: {
//     width: 44,
//     height: 44,
//     tintColor: "white",
//   },

//   divider: {
//     width: 1,
//     height: "100%",
//     backgroundColor: "#ffffff",
//     marginHorizontal: 10,
//     opacity: 0.4,
//   },

//   info: {
//     flex: 1,
//   },

//   topRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 4,
//   },

//   linha: {
//     color: "white",
//     fontSize: 24,
//     fontWeight: "bold",
//     marginRight: 10,
//   },

//   destino: {
//     color: "white",
//     fontSize: 15,
//     flex: 1,
//     opacity: 0.9,
//   },

//   metaRow: {
//     flexDirection: "row",
//     marginTop: 4,
//   },

//   metaItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginRight: 16,
//   },

//   metaIcon: {
//     width: 18,
//     height: 18,
//     tintColor: "#ccc",
//     marginRight: 4,
//   },

//   metaText: {
//     color: "#ccc",
//     fontSize: 14,
//   },
// });

import { View, Text, StyleSheet, Image } from "react-native";

type Props = {
  linha: string;
  destino: string;
  tempo: number;
  paradas: number;
};

export default function BusCard({ linha, destino, tempo, paradas }: Props) {
  const isAgora = tempo <= 0;

  return (
    <View style={styles.container}>
      {/* ÍCONE */}
      <Image
        source={require("../assets/icons/bus.png")}
        style={styles.busIcon}
      />

      {/* DIVISOR */}
      <View style={styles.divider} />

      {/* INFO */}
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.linha}>{linha}</Text>
          <Text style={styles.destino} numberOfLines={1}>
            {destino}
          </Text>
        </View>

        <View style={styles.metaRow}>
          {/* TEMPO */}
          <View style={styles.metaItem}>
            <Image
              source={require("../assets/icons/clock.png")}
              style={styles.metaIcon}
            />
            <Text style={styles.metaText}>
              {isAgora ? "Agora" : `${tempo} min`}
            </Text>
          </View>

          {/* PARADAS */}
          <View style={styles.metaItem}>
            <Image
              source={require("../assets/icons/map.png")}
              style={styles.metaIcon}
            />
            <Text style={styles.metaText}>
              {isAgora
                ? "0 paradas"
                : paradas === 1
                ? "1 parada"
                : `${paradas} paradas`}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#32384D",
    padding: 14,
    borderRadius: 20,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    height: 120
  },

  busIcon: {
    width: 44,
    height: 44,
    tintColor: "white",
  },

  divider: {
    width: 1,
    height: "100%",
    backgroundColor: "#ffffff",
    marginHorizontal: 10,
    opacity: 0.4,
  },

  info: {
    flex: 1,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  linha: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginRight: 10,
  },

  destino: {
    color: "white",
    fontSize: 20,
    flex: 1,
    opacity: 0.9,
  },

  metaRow: {
    flexDirection: "row",
    marginTop: 4,
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },

  metaIcon: {
    width: 28,
    height: 28,
    tintColor: "#ccc",
    marginRight: 4,
  },

  metaText: {
    color: "#ccc",
    fontSize: 18,
  },
});