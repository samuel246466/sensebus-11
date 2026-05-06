
// // import { View, StyleSheet, Text, FlatList } from "react-native";
// // import { useState } from "react";

// // import { useBusLocation } from "../hooks/useBusLocation";
// // import { useFakeBuses } from "../hooks/useFakeBuses";

// // import Header from "../components/Header";
// // import NearestStopCard from "../components/NearestStopCard";
// // import BusCard from "../components/BusCard";
// // import VoiceFAB from "../components/VoiceFAB";
// // import MapBackground from "../components/MapBackground";
// // import BottomBar from "../components/BottomBar";
// // import TopBar from "../components/TopBar";

// // import { useVoice } from "../hooks/useVoice";

// // export default function HomeScreen() {
// //   const { start, stop, recording } = useVoice();

// //   //  CORRETO
// //   const { enderecoParada, paradaLocation } = useBusLocation();
// //   const { buses } = useFakeBuses();

// //   const [modoRotas, setModoRotas] = useState(false);
// //   const [destino, setDestino] = useState<string | null>(null);
// //   const [rotas, setRotas] = useState<any[]>([]);

// //   //  FUNÇÃO CORRIGIDA
// //   const buscarRotas = async (destino: string) => {
// //     try {
// //       if (!paradaLocation) {
// //         console.log("Parada ainda não carregada");
// //         return;
// //       }

// //       const response = await fetch(
// //         `https://maps.googleapis.com/maps/api/directions/json?origin=${paradaLocation.latitude},${paradaLocation.longitude}&destination=${encodeURIComponent(
// //           destino
// //         )}&mode=transit&alternatives=true&key=${
// //           process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
// //         }`
// //       );

// //       const data = await response.json();

// //       if (!data.routes || data.routes.length === 0) {
// //         console.log("Nenhuma rota encontrada");
// //         return;
// //       }

// //       const rotasFormatadas = data.routes.map((rota: any, index: number) => {
// //         const leg = rota.legs[0];

// //         return {
// //           id: index.toString(),
// //           duracao: leg.duration.text,
// //           distancia: leg.distance.text,
// //           passos: leg.steps.filter(
// //             (s: any) => s.travel_mode === "TRANSIT"
// //           ),
// //         };
// //       });

// //       setRotas(rotasFormatadas);
// //       setModoRotas(true);

// //     } catch (error) {
// //       console.log("Erro ao buscar rotas:", error);
// //     }
// //   };

// //   const handleVoice = async () => {
// //     try {
// //       if (!recording) {
// //         await start();
// //       } else {
// //         const uri = await stop();
// //         if (!uri) return;

// //         const formData = new FormData();

// //         formData.append("audio", {
// //           uri,
// //           name: "audio.m4a",
// //           type: "audio/m4a",
// //         } as any);

// //         const res = await fetch(
// //           "http://192.168.100.21:3000/api/v1/audio/transcrever",
// //           {
// //             method: "POST",
// //             body: formData,
// //           }
// //         );

// //         const data = await res.json();

// //         const resIA = await fetch(
// //           "http://192.168.100.21:3000/api/v1/interpretar",
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify({ texto: data.texto }),
// //           }
// //         );

// //         const dataIA = await resIA.json();

// //         setDestino(dataIA.destino);

// //         // 🔥 AGORA FUNCIONA CORRETAMENTE
// //         await buscarRotas(dataIA.destino);
// //       }
// //     } catch (error) {
// //       console.log("Erro no fluxo de voz:", error);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <MapBackground />
// //       <TopBar />

// //       <FlatList
// //         data={modoRotas ? rotas : buses}
// //         keyExtractor={(item, index) =>
// //           modoRotas ? item.id : index.toString()
// //         }
// //         contentContainerStyle={styles.content}
// //         showsVerticalScrollIndicator={false}

// //         ListHeaderComponent={
// //           <>
// //             <View style={styles.topCard}>
// //               <Header />

// //               {!modoRotas ? (
// //                 <NearestStopCard endereco={enderecoParada} />
// //               ) : (
// //                 <>
// //                   <View style={styles.card}>
// //                     <Text style={styles.title}> Embarque</Text>
// //                     <Text>{enderecoParada?.linha1}</Text>
// //                     <Text>{enderecoParada?.linha2}</Text>
// //                   </View>

// //                   <View style={styles.card}>
// //                     <Text style={styles.title}> Destino</Text>
// //                     <Text>{destino}</Text>
// //                   </View>
// //                 </>
// //               )}

// //               <View style={styles.divider} />
// //             </View>

// //             <Text style={styles.texto1}>
// //               {modoRotas
// //                 ? "Rotas disponíveis"
// //                 : "Ônibus disponíveis na parada"}
// //             </Text>
// //           </>
// //         }

// //         renderItem={({ item }) =>
// //           modoRotas ? (
// //             <View style={styles.rotaCard}>
// //               <Text>🗺️ {item.duracao}</Text>
// //               <Text>📏 {item.distancia}</Text>

// //               {item.passos?.map((p: any, index: number) => (
// //                 <Text key={index} style={{ fontSize: 12 }}>
// //                   🚌 {p.transit_details?.line?.short_name}
// //                   {"\n"}
// //                   📍 {p.transit_details?.departure_stop?.name}
// //                   {"\n"}
// //                   ➡️ {p.transit_details?.arrival_stop?.name}
// //                 </Text>
// //               ))}
// //             </View>
// //           ) : (
// //             <BusCard
// //               linha={item.linha}
// //               destino={item.destino}
// //               tempo={item.tempo}
// //               paradas={item.paradas}
// //             />
// //           )
// //         }

// //         ListFooterComponent={<View style={{ height: 220 }} />}
// //       />

// //       <BottomBar />
// //       <VoiceFAB onPress={handleVoice} />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //   },

// //   content: {
// //     padding: 16,
// //     paddingBottom: 280,
// //   },

// //   topCard: {
// //     padding: 16,
// //     marginTop: 40,
// //   },

// //   divider: {
// //     height: 1,
// //     backgroundColor: "#2E3249",
// //     marginVertical: 5,
// //   },

// //   texto1: {
// //     marginBottom: 10,
// //     fontWeight: "600",
// //   },

// //   card: {
// //     backgroundColor: "white",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginTop: 10,
// //     elevation: 4,
// //   },

// //   title: {
// //     fontWeight: "bold",
// //     marginBottom: 5,
// //   },

// //   rotaCard: {
// //     backgroundColor: "#e6f0ff",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginBottom: 10,
// //   },
// // });





// // import { View, StyleSheet, Text, FlatList } from "react-native";
// // import { useState } from "react";

// // import { useBusLocation } from "../hooks/useBusLocation";
// // import { useFakeBuses } from "../hooks/useFakeBuses";

// // import Header from "../components/Header";
// // import NearestStopCard from "../components/NearestStopCard";
// // import BusCard from "../components/BusCard";
// // import VoiceFAB from "../components/VoiceFAB";
// // import MapBackground from "../components/MapBackground";
// // import BottomBar from "../components/BottomBar";
// // import TopBar from "../components/TopBar";

// // import { useVoice } from "../hooks/useVoice";

// // export default function HomeScreen() {
// //   const { start, stop, recording } = useVoice();

// //   const { enderecoParada, paradaLocation } = useBusLocation();
// //   const { buses } = useFakeBuses();

// //   const [modoRotas, setModoRotas] = useState(false);
// //   const [destino, setDestino] = useState<string | null>(null);
// //   const [rotas, setRotas] = useState<any[]>([]);

// //   // 🔥 NOVOS STATES
// //   const [rotaSelecionada, setRotaSelecionada] = useState<any | null>(null);
// //   const [embarque, setEmbarque] = useState<string | null>(null);

// //   // 🔥 BUSCAR ROTAS
// //   const buscarRotas = async (destino: string) => {
// //     try {
// //       if (!paradaLocation) {
// //         console.log("Parada ainda não carregada");
// //         return;
// //       }

// //       const response = await fetch(
// //         `https://maps.googleapis.com/maps/api/directions/json?origin=${paradaLocation.latitude},${paradaLocation.longitude}&destination=${encodeURIComponent(
// //           destino
// //         )}&mode=transit&alternatives=true&key=${
// //           process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
// //         }`
// //       );

// //       const data = await response.json();

// //       if (!data.routes || data.routes.length === 0) {
// //         console.log("Nenhuma rota encontrada");
// //         return;
// //       }

// //       const rotasFormatadas = data.routes.map((rota: any, index: number) => {
// //         const leg = rota.legs[0];

// //         return {
// //           id: index.toString(),
// //           duracao: leg.duration.text,
// //           distancia: leg.distance.text,
// //           passos: leg.steps.filter(
// //             (s: any) => s.travel_mode === "TRANSIT"
// //           ),
// //         };
// //       });

// //       setRotas(rotasFormatadas);
// //       setModoRotas(true);

// //     } catch (error) {
// //       console.log("Erro ao buscar rotas:", error);
// //     }
// //   };

// //   // 🔥 NOVA FUNÇÃO → SELECIONAR ROTA
// //   const selecionarRota = (rota: any) => {
// //     setRotaSelecionada(rota);

// //     if (rota.passos && rota.passos.length > 0) {
// //       const primeiroOnibus = rota.passos.find(
// //         (p: any) => p.travel_mode === "TRANSIT"
// //       );

// //       const parada = primeiroOnibus?.transit_details?.departure_stop?.name;

// //       setEmbarque(parada);
// //     }
// //   };

// //   const handleVoice = async () => {
// //     try {
// //       if (!recording) {
// //         await start();
// //       } else {
// //         const uri = await stop();
// //         if (!uri) return;

// //         const formData = new FormData();

// //         formData.append("audio", {
// //           uri,
// //           name: "audio.m4a",
// //           type: "audio/m4a",
// //         } as any);

// //         const res = await fetch(
// //           "http://192.168.100.21:3000/api/v1/audio/transcrever",
// //           {
// //             method: "POST",
// //             body: formData,
// //           }
// //         );

// //         const data = await res.json();

// //         const resIA = await fetch(
// //           "http://192.168.100.21:3000/api/v1/interpretar",
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify({ texto: data.texto }),
// //           }
// //         );

// //         const dataIA = await resIA.json();

// //         // 🔥 CASO 1 → BUSCAR ROTAS
// //         if (dataIA.intencao === "ir_para_destino") {
// //           setDestino(dataIA.destino);
// //           await buscarRotas(dataIA.destino);
// //           return;
// //         }

// //         // 🔥 CASO 2 → SELECIONAR ROTA
// //         if (dataIA.intencao === "selecionar_rota") {
// //           const rota = rotas[dataIA.indiceRota];

// //           if (rota) {
// //             selecionarRota(rota);
// //           }

// //           return;
// //         }
// //       }
// //     } catch (error) {
// //       console.log("Erro no fluxo de voz:", error);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <MapBackground />
// //       <TopBar />

// //       <FlatList
// //         data={modoRotas ? rotas : buses}
// //         keyExtractor={(item, index) =>
// //           modoRotas ? item.id : index.toString()
// //         }
// //         contentContainerStyle={styles.content}
// //         showsVerticalScrollIndicator={false}

// //         ListHeaderComponent={
// //           <>
// //             <View style={styles.topCard}>
// //               <Header />

// //               {!modoRotas ? (
// //                 <NearestStopCard endereco={enderecoParada} />
// //               ) : (
// //                 <>
// //                   <View style={styles.card}>
// //                     <Text style={styles.title}>📍 Embarque</Text>

// //                     {/* 🔥 SE JÁ ESCOLHEU ROTA */}
// //                     {embarque ? (
// //                       <Text>{embarque}</Text>
// //                     ) : (
// //                       <>
// //                         <Text>{enderecoParada?.linha1}</Text>
// //                         <Text>{enderecoParada?.linha2}</Text>
// //                       </>
// //                     )}
// //                   </View>

// //                   <View style={styles.card}>
// //                     <Text style={styles.title}>🎯 Destino</Text>
// //                     <Text>{destino}</Text>
// //                   </View>
// //                 </>
// //               )}

// //               <View style={styles.divider} />
// //             </View>

// //             <Text style={styles.texto1}>
// //               {modoRotas
// //                 ? "Rotas disponíveis"
// //                 : "Ônibus disponíveis na parada"}
// //             </Text>
// //           </>
// //         }

// //         renderItem={({ item, index }) =>
// //           modoRotas ? (
// //             <View style={styles.rotaCard}>
// //               <Text>🗺️ {item.duracao}</Text>
// //               <Text>📏 {item.distancia}</Text>

// //               {item.passos?.map((p: any, i: number) => (
// //                 <Text key={i} style={{ fontSize: 12 }}>
// //                   🚌 {p.transit_details?.line?.short_name}
// //                   {"\n"}
// //                   📍 {p.transit_details?.departure_stop?.name}
// //                   {"\n"}
// //                   ➡️ {p.transit_details?.arrival_stop?.name}
// //                 </Text>
// //               ))}

// //               {/* 🔥 CLIQUE MANUAL (extra) */}
// //               <Text
// //                 style={{ marginTop: 10, color: "blue" }}
// //                 onPress={() => selecionarRota(item)}
// //               >
// //                 Selecionar esta rota
// //               </Text>
// //             </View>
// //           ) : (
// //             <BusCard
// //               linha={item.linha}
// //               destino={item.destino}
// //               tempo={item.tempo}
// //               paradas={item.paradas}
// //             />
// //           )
// //         }

// //         ListFooterComponent={<View style={{ height: 220 }} />}
// //       />

// //       <BottomBar />
// //       <VoiceFAB onPress={handleVoice} />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //   },

// //   content: {
// //     padding: 16,
// //     paddingBottom: 280,
// //   },

// //   topCard: {
// //     padding: 16,
// //     marginTop: 40,
// //   },

// //   divider: {
// //     height: 1,
// //     backgroundColor: "#2E3249",
// //     marginVertical: 5,
// //   },

// //   texto1: {
// //     marginBottom: 10,
// //     fontWeight: "600",
// //   },

// //   card: {
// //     backgroundColor: "white",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginTop: 10,
// //     elevation: 4,
// //   },

// //   title: {
// //     fontWeight: "bold",
// //     marginBottom: 5,
// //   },

// //   rotaCard: {
// //     backgroundColor: "#e6f0ff",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginBottom: 10,
// //   },
// // });







// // import { View, StyleSheet, Text, FlatList } from "react-native";
// // import { useState } from "react";

// // import { useBusLocation } from "../hooks/useBusLocation";
// // import { useFakeBuses } from "../hooks/useFakeBuses";

// // import Header from "../components/Header";
// // import NearestStopCard from "../components/NearestStopCard";
// // import BusCard from "../components/BusCard";
// // import VoiceFAB from "../components/VoiceFAB";
// // import MapBackground from "../components/MapBackground";
// // import BottomBar from "../components/BottomBar";
// // import TopBar from "../components/TopBar";

// // import RouteCard from "../components/RouteCard";

// // import { useVoice } from "../hooks/useVoice";

// // export default function HomeScreen() {
// //   const { start, stop, recording } = useVoice();

// //   const {
// //     enderecoParada,
// //     paradaLocation,
// //     atualizarParada,
// //   } = useBusLocation();

// //   const { buses } = useFakeBuses();

// //   const [modoRotas, setModoRotas] = useState(false);
// //   const [destino, setDestino] = useState<string | null>(null);
// //   const [rotas, setRotas] = useState<any[]>([]);
// //   const [rotaSelecionada, setRotaSelecionada] = useState<any | null>(null);

// //   // 🔥 BUSCAR ROTAS
// //   const buscarRotas = async (destino: string) => {
// //     try {
// //       if (!paradaLocation) return;

// //       const response = await fetch(
// //         `https://maps.googleapis.com/maps/api/directions/json?origin=${paradaLocation.latitude},${paradaLocation.longitude}&destination=${encodeURIComponent(
// //           destino
// //         )}&mode=transit&alternatives=true&key=${
// //           process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
// //         }`
// //       );

// //       const data = await response.json();

// //       if (!data.routes || data.routes.length === 0) {
// //         console.log("Nenhuma rota encontrada");
// //         return;
// //       }

// //       const rotasFormatadas = data.routes.map((rota: any, index: number) => {
// //         const leg = rota.legs[0];

// //         return {
// //           id: index + 1, // 🔥 AGORA COMEÇA EM 1
// //           duracao: leg.duration.text,
// //           distancia: leg.distance.text,
// //           passos: leg.steps.filter(
// //             (s: any) => s.travel_mode === "TRANSIT"
// //           ),
// //         };
// //       });

// //       setRotas(rotasFormatadas);
// //       setModoRotas(true);
// //       setRotaSelecionada(null);

// //     } catch (error) {
// //       console.log("Erro ao buscar rotas:", error);
// //     }
// //   };

// //   // 🔥 SELECIONAR ROTA
// //   const selecionarRota = async (rota: any) => {
// //     try {
// //       setRotaSelecionada(rota);

// //       const primeiroPasso = rota.passos?.find(
// //         (p: any) => p.travel_mode === "TRANSIT"
// //       );

// //       const nomeParada =
// //         primeiroPasso?.transit_details?.departure_stop?.name;

// //       if (!nomeParada) return;

// //       const geoResponse = await fetch(
// //         `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
// //           nomeParada
// //         )}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
// //       );

// //       const geoData = await geoResponse.json();

// //       if (!geoData.results || geoData.results.length === 0) return;

// //       const location = geoData.results[0].geometry.location;

// //       await atualizarParada({
// //         latitude: location.lat,
// //         longitude: location.lng,
// //       });

// //     } catch (error) {
// //       console.log("Erro ao selecionar rota:", error);
// //     }
// //   };

// //   // 🔥 VOZ
// //   const handleVoice = async () => {
// //     try {
// //       if (!recording) {
// //         await start();
// //       } else {
// //         const uri = await stop();
// //         if (!uri) return;

// //         const formData = new FormData();

// //         formData.append("audio", {
// //           uri,
// //           name: "audio.m4a",
// //           type: "audio/m4a",
// //         } as any);

// //         const res = await fetch(
// //           "http://192.168.100.21:3000/api/v1/audio/transcrever",
// //           { method: "POST", body: formData }
// //         );

// //         const data = await res.json();

// //         const resIA = await fetch(
// //           "http://192.168.100.21:3000/api/v1/interpretar",
// //           {
// //             method: "POST",
// //             headers: { "Content-Type": "application/json" },
// //             body: JSON.stringify({ texto: data.texto }),
// //           }
// //         );

// //         const dataIA = await resIA.json();

// //         // 🔥 BUSCAR ROTAS
// //         if (dataIA.intencao === "ir_para_destino") {
// //           setDestino(dataIA.destino);
// //           await buscarRotas(dataIA.destino);
// //           return;
// //         }

// //         // 🔥 SELECIONAR ROTA (CORRIGIDO)
// //         if (dataIA.intencao === "selecionar_rota") {
// //           const indice = dataIA.indiceRota - 1;

// //           if (indice < 0 || indice >= rotas.length) {
// //             console.log("Rota inválida");
// //             return;
// //           }

// //           await selecionarRota(rotas[indice]);
// //           return;
// //         }
// //       }
// //     } catch (error) {
// //       console.log("Erro no fluxo de voz:", error);
// //     }
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <MapBackground />
// //       <TopBar />

// //       <FlatList
// //         data={modoRotas ? rotas : buses}
// //         keyExtractor={(item, index) =>
// //           modoRotas ? item.id.toString() : index.toString()
// //         }
// //         contentContainerStyle={styles.content}
// //         showsVerticalScrollIndicator={false}

// //         ListHeaderComponent={
// //           <>
// //             <View style={styles.topCard}>
// //               <Header />

// //               {!modoRotas ? (
// //                 <NearestStopCard endereco={enderecoParada} />
// //               ) : (
// //                 <>
// //                   <View style={styles.card}>
// //                     <Text style={styles.title}>📍 Embarque</Text>
// //                     <Text>{enderecoParada?.linha1}</Text>
// //                     <Text>{enderecoParada?.linha2}</Text>
// //                   </View>

// //                   <View style={styles.card}>
// //                     <Text style={styles.title}>🎯 Destino</Text>
// //                     <Text>{destino}</Text>
// //                   </View>
// //                 </>
// //               )}

// //               <View style={styles.divider} />
// //             </View>

// //             <Text style={styles.texto1}>
// //               {modoRotas
// //                 ? "Rotas disponíveis"
// //                 : "Ônibus disponíveis na parada"}
// //             </Text>
// //           </>
// //         }

// //         renderItem={({ item }) =>
// //           modoRotas ? (
// //             <View
// //               style={[
// //                 styles.rotaCard,
// //                 rotaSelecionada?.id === item.id && {
// //                   borderWidth: 2,
// //                   borderColor: "blue",
// //                 },
// //               ]}
// //             >
// //               {/* 🔥 NUMERAÇÃO */}
// //               <Text style={{ fontWeight: "bold", fontSize: 16 }}>
// //                 Rota {item.id}
// //               </Text>

// //               <Text>🗺️ {item.duracao}</Text>
// //               <Text>📏 {item.distancia}</Text>

// //               {item.passos?.map((p: any, i: number) => (
// //                 <Text key={i} style={{ fontSize: 12 }}>
// //                   🚌 {p.transit_details?.line?.short_name}
// //                   {"\n"}
// //                   📍 {p.transit_details?.departure_stop?.name}
// //                   {"\n"}
// //                   ➡️ {p.transit_details?.arrival_stop?.name}
// //                 </Text>
// //               ))}

// //               <Text style={{ marginTop: 10, color: "blue" }}>
// //                 Diga: "Selecionar rota {item.id}"
// //               </Text>

// //               <Text
// //                 style={{ marginTop: 5, color: "blue" }}
// //                 onPress={() => selecionarRota(item)}
// //               >
// //                 Selecionar esta rota
// //               </Text>
// //             </View>
// //           ) : (
// //             <BusCard {...item} />
// //           )
// //         }

// //         ListFooterComponent={<View style={{ height: 220 }} />}
// //       />

// //       <BottomBar />
// //       <VoiceFAB onPress={handleVoice} />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },

// //   content: {
// //     padding: 16,
// //     paddingBottom: 280,
// //   },

// //   topCard: {
// //     padding: 16,
// //     marginTop: 40,
// //   },

// //   divider: {
// //     height: 1,
// //     backgroundColor: "#2E3249",
// //     marginVertical: 5,
// //   },

// //   texto1: {
// //     marginBottom: 10,
// //     fontWeight: "600",
// //   },

// //   card: {
// //     backgroundColor: "white",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginTop: 10,
// //     elevation: 4,
// //   },

// //   title: {
// //     fontWeight: "bold",
// //     marginBottom: 5,
// //   },

// //   rotaCard: {
// //     backgroundColor: "#e6f0ff",
// //     padding: 12,
// //     borderRadius: 10,
// //     marginBottom: 10,
// //   },
// // });



// import { View, StyleSheet, Text, FlatList } from "react-native";
// import { useState } from "react";

// import { useBusLocation } from "../hooks/useBusLocation";
// import { useFakeBuses } from "../hooks/useFakeBuses";

// import Header from "../components/Header";
// import NearestStopCard from "../components/NearestStopCard";
// import BusCard from "../components/BusCard";
// import VoiceFAB from "../components/VoiceFAB";
// import MapBackground from "../components/MapBackground";
// import BottomBar from "../components/BottomBar";
// import TopBar from "../components/TopBar";
// import RouteCard from "../components/RouteCard";

// import { useVoice } from "../hooks/useVoice";

// export default function HomeScreen() {
//   const { start, stop, recording } = useVoice();

//   const {
//     enderecoParada,
//     paradaLocation,
//     atualizarParada,
//   } = useBusLocation();

//   const { buses } = useFakeBuses();

//   const [modoRotas, setModoRotas] = useState(false);
//   const [destino, setDestino] = useState<string | null>(null);
//   const [rotas, setRotas] = useState<any[]>([]);
//   const [rotaSelecionada, setRotaSelecionada] = useState<any | null>(null);

//   // 🔥 BUSCAR ROTAS
//   const buscarRotas = async (destino: string) => {
//     try {
//       if (!paradaLocation) return;

//       const response = await fetch(
//         `https://maps.googleapis.com/maps/api/directions/json?origin=${paradaLocation.latitude},${paradaLocation.longitude}&destination=${encodeURIComponent(
//           destino
//         )}&mode=transit&alternatives=true&key=${
//           process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
//         }`
//       );

//       const data = await response.json();

//       if (!data.routes?.length) return;

//       const rotasFormatadas = data.routes.map((rota: any, index: number) => {
//         const leg = rota.legs[0];

//         return {
//           id: index + 1, // começa em 1
//           duracao: leg.duration.text,
//           distancia: leg.distance.text,
//           passos: leg.steps.filter(
//             (s: any) => s.travel_mode === "TRANSIT"
//           ),
//         };
//       });

//       setRotas(rotasFormatadas);
//       setModoRotas(true);
//       setRotaSelecionada(null);

//     } catch (error) {
//       console.log("Erro ao buscar rotas:", error);
//     }
//   };

//   // 🔥 SELECIONAR ROTA
//   const selecionarRota = async (rota: any) => {
//     try {
//       setRotaSelecionada(rota);

//       const primeiroPasso = rota.passos?.find(
//         (p: any) => p.travel_mode === "TRANSIT"
//       );

//       const nomeParada =
//         primeiroPasso?.transit_details?.departure_stop?.name;

//       if (!nomeParada) return;

//       const geoResponse = await fetch(
//         `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
//           nomeParada
//         )}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
//       );

//       const geoData = await geoResponse.json();

//       if (!geoData.results?.length) return;

//       const location = geoData.results[0].geometry.location;

//       await atualizarParada({
//         latitude: location.lat,
//         longitude: location.lng,
//       });

//     } catch (error) {
//       console.log("Erro ao selecionar rota:", error);
//     }
//   };

//   // 🔥 VOZ
//   const handleVoice = async () => {
//     try {
//       if (!recording) {
//         await start();
//       } else {
//         const uri = await stop();
//         if (!uri) return;

//         const formData = new FormData();

//         formData.append("audio", {
//           uri,
//           name: "audio.m4a",
//           type: "audio/m4a",
//         } as any);

//         const res = await fetch(
//           "http://192.168.100.21:3000/api/v1/audio/transcrever",
//           { method: "POST", body: formData }
//         );

//         const data = await res.json();

//         const resIA = await fetch(
//           "http://192.168.100.21:3000/api/v1/interpretar",
//           {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ texto: data.texto }),
//           }
//         );

//         const dataIA = await resIA.json();

//         // 🔥 BUSCAR ROTAS
//         if (dataIA.intencao === "ir_para_destino") {
//           setDestino(dataIA.destino);
//           await buscarRotas(dataIA.destino);
//           return;
//         }

//         // 🔥 SELECIONAR ROTA
//         if (dataIA.intencao === "selecionar_rota") {
//           const indice = dataIA.indiceRota - 1;

//           if (indice < 0 || indice >= rotas.length) {
//             console.log("Rota inválida");
//             return;
//           }

//           await selecionarRota(rotas[indice]);
//           return;
//         }
//       }
//     } catch (error) {
//       console.log("Erro no fluxo de voz:", error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <MapBackground />
//       <TopBar />

//       <FlatList
//         data={modoRotas ? rotas : buses}
//         keyExtractor={(item, index) =>
//           modoRotas ? item.id.toString() : index.toString()
//         }
//         contentContainerStyle={styles.content}
//         showsVerticalScrollIndicator={false}

//         ListHeaderComponent={
//           <>
//             <View style={styles.topCard}>
//               <Header />

//               {!modoRotas ? (
//                 <NearestStopCard endereco={enderecoParada} />
//               ) : (
//                 <>
//                   <View style={styles.card}>
//                     <Text style={styles.title}> Embarque</Text>
//                     <Text>{enderecoParada?.linha1}</Text>
//                     <Text>{enderecoParada?.linha2}</Text>
//                   </View>

//                   <View style={styles.card}>
//                     <Text style={styles.title}> Destino</Text>
//                     <Text>{destino}</Text>
//                   </View>
//                 </>
//               )}

//               <View style={styles.divider} />
//             </View>

//             <Text style={styles.texto1}>
//               {modoRotas
//                 ? "Rotas disponíveis"
//                 : "Ônibus disponíveis na parada"}
//             </Text>
//           </>
//         }

//         // 🔥 AQUI ESTÁ A MUDANÇA PRINCIPAL
//         renderItem={({ item }) =>
//           modoRotas ? (
//             <RouteCard
//               duracao={item.duracao}
//               distancia={item.distancia}
//               passos={item.passos}
//               selecionado={rotaSelecionada?.id === item.id}
//               onSelect={() => selecionarRota(item)}
//             />
//           ) : (
//             <BusCard {...item} />
//           )
//         }

//         ListFooterComponent={<View style={{ height: 220 }} />}
//       />

//       <BottomBar />
//       <VoiceFAB onPress={handleVoice} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   content: {
//     padding: 16,
//     paddingBottom: 280,
//   },

//   topCard: {
//     padding: 16,
//     marginTop: 40,
//   },

//   divider: {
//     height: 1,
//     backgroundColor: "#2E3249",
//     marginVertical: 5,
//   },

//   texto1: {
//     marginBottom: 10,
//     fontWeight: "600",
//   },

//   card: {
//     backgroundColor: "white",
//     padding: 12,
//     borderRadius: 10,
//     marginTop: 10,
//     elevation: 4,
//   },

//   title: {
//     fontWeight: "bold",
//     marginBottom: 5,
//   },
// });

import { View, StyleSheet, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";

import { useBusLocation } from "../hooks/useBusLocation";
import { useFakeBuses } from "../hooks/useFakeBuses";

import Header from "../components/Header";
import NearestStopCard from "../components/NearestStopCard";
import BusCard from "../components/BusCard";
import VoiceFAB from "../components/VoiceFAB";
import MapBackground from "../components/MapBackground";
import BottomBar from "../components/BottomBar";
import TopBar from "../components/TopBar";
import RouteCard from "../components/RouteCard";

import { useVoice } from "../hooks/useVoice";

export default function HomeScreen() {
  const { start, stop, recording } = useVoice();

  const {
    enderecoParada,
    paradaLocation,
    atualizarParada,
  } = useBusLocation();

  const { buses } = useFakeBuses();

  const [modoRotas, setModoRotas] = useState(false);
  const [destino, setDestino] = useState<string | null>(null);
  const [rotas, setRotas] = useState<any[]>([]);
  const [rotaSelecionada, setRotaSelecionada] = useState<any | null>(null);

  //  NOVA FUNÇÃO (BASEADA NO MAPA)
  const iniciarRota = () => {
    if (!rotaSelecionada) {
      Alert.alert("Selecione uma rota", "Escolha uma rota antes de iniciar.");
      return;
    }

    Alert.alert("Rota iniciada", "Seu percurso foi iniciado !");
    
    //  Aqui depois você pode navegar:
    // router.push({ pathname: "/mapa", params: { destino } });
  };

  //  BUSCAR ROTAS
  const buscarRotas = async (destino: string) => {
    try {
      if (!paradaLocation) return;

      const response = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${paradaLocation.latitude},${paradaLocation.longitude}&destination=${encodeURIComponent(
          destino
        )}&mode=transit&alternatives=true&key=${
          process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
        }`
      );

      const data = await response.json();

      if (!data.routes?.length) return;

      const rotasFormatadas = data.routes.map((rota: any, index: number) => {
        const leg = rota.legs[0];

        return {
          id: index + 1,
          duracao: leg.duration.text,
          distancia: leg.distance.text,
          passos: leg.steps.filter(
            (s: any) => s.travel_mode === "TRANSIT"
          ),
        };
      });

      setRotas(rotasFormatadas);
      setModoRotas(true);
      setRotaSelecionada(null);

    } catch (error) {
      console.log("Erro ao buscar rotas:", error);
    }
  };

  // 🔥 SELECIONAR ROTA
  const selecionarRota = async (rota: any) => {
    try {
      setRotaSelecionada(rota);

      const primeiroPasso = rota.passos?.find(
        (p: any) => p.travel_mode === "TRANSIT"
      );

      const nomeParada =
        primeiroPasso?.transit_details?.departure_stop?.name;

      if (!nomeParada) return;

      const geoResponse = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          nomeParada
        )}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results?.length) return;

      const location = geoData.results[0].geometry.location;

      await atualizarParada({
        latitude: location.lat,
        longitude: location.lng,
      });

    } catch (error) {
      console.log("Erro ao selecionar rota:", error);
    }
  };

  // 🔥 VOZ
  const handleVoice = async () => {
    try {
      if (!recording) {
        await start();
      } else {
        const uri = await stop();
        if (!uri) return;

        const formData = new FormData();

        formData.append("audio", {
          uri,
          name: "audio.m4a",
          type: "audio/m4a",
        } as any);

        const res = await fetch(
          "http://192.168.100.21:3000/api/v1/audio/transcrever",
          { method: "POST", body: formData }
        );

        const data = await res.json();

        const resIA = await fetch(
          "http://192.168.100.21:3000/api/v1/interpretar",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texto: data.texto }),
          }
        );

        const dataIA = await resIA.json();

        if (dataIA.intencao === "ir_para_destino") {
          setDestino(dataIA.destino);
          await buscarRotas(dataIA.destino);
          return;
        }

        if (dataIA.intencao === "selecionar_rota") {
          const indice = dataIA.indiceRota - 1;

          if (indice < 0 || indice >= rotas.length) {
            console.log("Rota inválida");
            return;
          }

          await selecionarRota(rotas[indice]);
          return;
        }
      }
    } catch (error) {
      console.log("Erro no fluxo de voz:", error);
    }
  };

  return (
    <View style={styles.container}>
      <MapBackground />
      <TopBar />

      <FlatList
        data={modoRotas ? rotas : buses}
        keyExtractor={(item, index) =>
          modoRotas ? item.id.toString() : index.toString()
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}

        ListHeaderComponent={
          <>
            <View style={styles.topCard}>
              <Header />

              {!modoRotas ? (
                <NearestStopCard endereco={enderecoParada} />
              ) : (
                <>
                  <View style={styles.card}>
                    <Text style={styles.title}> Embarque</Text>
                    <Text>{enderecoParada?.linha1}</Text>
                    <Text>{enderecoParada?.linha2}</Text>

                    {/*  BOTÃO NOVO */}
                    <TouchableOpacity
                      style={styles.botaoIniciar}
                      onPress={iniciarRota}
                    >
                      <Text style={styles.textoBotao}>
                        Iniciar Rota
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.card}>
                    <Text style={styles.title}> Destino</Text>
                    <Text>{destino}</Text>
                  </View>
                </>
              )}

              <View style={styles.divider} />
            </View>

            <Text style={styles.texto1}>
              {modoRotas
                ? "Rotas disponíveis"
                : "Ônibus disponíveis na parada"}
            </Text>
          </>
        }

        renderItem={({ item }) =>
          modoRotas ? (
            <RouteCard
              duracao={item.duracao}
              distancia={item.distancia}
              passos={item.passos}
              selecionado={rotaSelecionada?.id === item.id}
              onSelect={() => selecionarRota(item)}
            />
          ) : (
            <BusCard {...item} />
          )
        }

        ListFooterComponent={<View style={{ height: 220 }} />}
      />

      <BottomBar />
      <VoiceFAB onPress={handleVoice} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  content: {
    padding: 16,
    paddingBottom: 280,
  },

  topCard: {
    padding: 16,
    marginTop: 40,
  },

  divider: {
    height: 1,
    backgroundColor: "#2E3249",
    marginVertical: 5,
  },

  texto1: {
    marginBottom: 10,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    elevation: 4,
  },

  title: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  //  NOVO ESTILO
  botaoIniciar: {
    marginTop: 10,
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  textoBotao: {
    color: "white",
    fontWeight: "bold",
  },
});