
import * as Location from "expo-location";
import React, { useEffect, useState, useRef } from "react";
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert
} from "react-native";

import MapView, { Marker, Polyline } from "react-native-maps";
import { useLocalSearchParams } from "expo-router";
import polyline from "@mapbox/polyline";

type Parada = {
  latitude: number;
  longitude: number;
  titulo: string;
};

type Linha = {
  linha: string;
  origem: string;
  destino: string;
};

export default function Mapa() {
  const { destino } = useLocalSearchParams<{ destino?: string }>();

  const mapRef = useRef<MapView>(null);

  const [modoNavegacao, setModoNavegacao] = useState(false);
  const [watchId, setWatchId] = useState<any>(null);
  const [alertaAtivado, setAlertaAtivado] = useState(false);

  //  NOVO ALERTA UMA PARADA ANTES
  const [alertaUmaParada, setAlertaUmaParada] = useState(false);

  const [userLocation, setUserLocation] = useState({
    latitude: -3.1190275,
    longitude: -60.0217314,
  });

  const [location, setLocation] = useState({
    latitude: -3.1190275,
    longitude: -60.0217314,
  });

  const [paradas, setParadas] = useState<Parada[]>([]);
  const [rotas, setRotas] = useState<any[]>([]);
  const [rotaSelecionada, setRotaSelecionada] = useState(0);
  const [rotaPolyline, setRotaPolyline] = useState<any[]>([]);
  const [paradaProxima, setParadaProxima] = useState<Parada | null>(null);

  useEffect(() => { 
    getUserLocation();

    if (destino) {
      buscarDestino(destino);
    }
  }, [destino]);

  useEffect(() => {
    if (userLocation && location) {
      buscarRotaOnibus();
    }
  }, [userLocation, location]);

  useEffect(() => {
    if (modoNavegacao && mapRef.current) {

      mapRef.current.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });

      //  recalcula parada mais próxima
      encontrarParadaMaisProxima(paradas);

      verificarChegadaParada();

      //  verificar uma parada antes
      verificarUmaParadaAntes();
    }
  }, [userLocation]);

  const iniciarPercurso = async () => {
    setModoNavegacao(true);
    setAlertaAtivado(false);
    setAlertaUmaParada(false);

    const watcher = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000,
        distanceInterval: 5,
      },
      (location) => {
        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    );

    setWatchId(watcher);
  };

  const pararPercurso = () => {
    if (watchId) {
      watchId.remove();
    }

    setModoNavegacao(false);
  };

  const verificarChegadaParada = () => {
    if (!paradaProxima || alertaAtivado) return;

    const distancia = calcularDistancia(
      userLocation.latitude,
      userLocation.longitude,
      paradaProxima.latitude,
      paradaProxima.longitude
    );

    if (distancia <= 0.05) {
      setAlertaAtivado(true);

      Alert.alert(
        "🚌 Chegando na parada",
        "Você está próximo da sua parada. Prepare-se para embarcar.",
        [{ text: "OK" }]
      );
    }
  };

  // 🆕 NOVA FUNÇÃO - UMA PARADA ANTES
  const verificarUmaParadaAntes = () => {
    if (!paradaProxima || alertaUmaParada || paradas.length < 2) return;

    const index = paradas.findIndex(
      (p) =>
        p.latitude === paradaProxima.latitude &&
        p.longitude === paradaProxima.longitude
    );

    if (index === paradas.length - 2) {
      setAlertaUmaParada(true);

      Alert.alert(
        " Prepare-se para descer",
        "Você está a uma parada do seu destino. Peça parada!",
        [{ text: "OK" }]
      );
    }
  };

  const getUserLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") return;

    const location = await Location.getCurrentPositionAsync({});

    setUserLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });
  };

  const buscarDestino = async (destino: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${destino}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await response.json();

      if (data.results.length > 0) {
        const location = data.results[0].geometry.location;

        setLocation({
          latitude: location.lat,
          longitude: location.lng,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const calcularDistancia = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const encontrarParadaMaisProxima = (paradasLista: Parada[]) => {
    if (!userLocation || paradasLista.length === 0) return;

    let menorDistancia = Infinity;
    let paradaMaisProxima: Parada | null = null;

    paradasLista.forEach((parada: Parada) => {
      const distancia = calcularDistancia(
        userLocation.latitude,
        userLocation.longitude,
        parada.latitude,
        parada.longitude
      );

      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        paradaMaisProxima = parada;
      }
    });

    setParadaProxima(paradaMaisProxima);
  };

  const buscarRotaOnibus = async () => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${userLocation.latitude},${userLocation.longitude}&destination=${location.latitude},${location.longitude}&mode=transit&alternatives=true&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await response.json();

      const rotasTemp: any[] = [];

      data.routes.forEach((rota: any, index: number) => {
        const steps = rota.legs[0].steps;

        const linhas: Linha[] = [];

        steps.forEach((step: any) => {
          if (step.travel_mode === "TRANSIT") {
            const partida = step.transit_details.departure_stop;
            const chegada = step.transit_details.arrival_stop;

            linhas.push({
              linha: step.transit_details.line.short_name,
              origem: partida.name,
              destino: chegada.name,
            });
          }
        });

        rotasTemp.push({
          id: index,
          duracao: rota.legs[0].duration.text,
          distancia: rota.legs[0].distance.text,
          linhas,
          rotaCompleta: rota,
        });
      });

      setRotas(rotasTemp);

      setTimeout(() => {
        selecionarRota(0, rotasTemp);
      }, 500);
    } catch (error) {
      console.log(error);
    }
  };

  const selecionarRota = (index: number, rotasLista = rotas) => {
    setRotaSelecionada(index);

    const rota = rotasLista[index];

    if (!rota) return;

    const steps = rota.rotaCompleta.legs[0].steps;

    const paradasTemp: Parada[] = [];

    steps.forEach((step: any) => {
      if (step.travel_mode === "TRANSIT") {
        const partida = step.transit_details.departure_stop;
        const chegada = step.transit_details.arrival_stop;

        paradasTemp.push({
          latitude: partida.location.lat,
          longitude: partida.location.lng,
          titulo: `Pegar ${step.transit_details.line.short_name}`,
        });

        paradasTemp.push({
          latitude: chegada.location.lat,
          longitude: chegada.location.lng,
          titulo: "Descer aqui",
        });
      }
    });

    const points = polyline.decode(
      rota.rotaCompleta.overview_polyline.points
    );

    const coords = points.map((point: any) => ({
      latitude: point[0],
      longitude: point[1],
    }));

    setRotaPolyline(coords);
    setParadas(paradasTemp);
    encontrarParadaMaisProxima(paradasTemp);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={userLocation}
          title="Minha localização"
          pinColor="blue"
        />

        <Marker coordinate={location} title="Destino" />

        {paradas.map((parada: Parada, index: number) => {
          const isProxima =
            paradaProxima &&
            parada.latitude === paradaProxima.latitude &&
            parada.longitude === paradaProxima.longitude;

          return (
            <Marker
              key={index}
              coordinate={{
                latitude: parada.latitude,
                longitude: parada.longitude,
              }}
              title={isProxima ? "Parada mais próxima" : parada.titulo}
              pinColor={isProxima ? "orange" : "green"}
            />
          );
        })}

        {rotaPolyline.length > 0 && (
          <Polyline
            coordinates={rotaPolyline}
            strokeWidth={5}
            strokeColor="blue"
          />
        )}
      </MapView>

      {!modoNavegacao ? (
        <TouchableOpacity
          style={styles.botaoNavegacao}
          onPress={iniciarPercurso}
        >
          <Text style={styles.textoBotao}>
             Iniciar Percurso
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.botaoParar}
          onPress={pararPercurso}
        >
          <Text style={styles.textoBotao}>
             Parar Percurso
          </Text>
        </TouchableOpacity>
      )}

      {/* {paradaProxima && (
        <View style={styles.paradaProxima}>
          <Text style={{ fontWeight: "bold", color: "#ffff" }}>
             Parada mais próxima
          </Text>

          <Text>{paradaProxima.titulo}</Text>

          <Text> Ônibus disponíveis:</Text>

          {rotas[rotaSelecionada]?.linhas.map(
            (linha: Linha, index: number) => (
              <Text key={index}>• {linha.linha}</Text>
            )
          )}
        </View>
      )} */}

      <ScrollView style={styles.rotasContainer}>
        {rotas.map((rota: any, index: number) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.rotaBox,
              rotaSelecionada === index && styles.rotaSelecionada,
            ]}
            onPress={() => selecionarRota(index)}
          >
            <Text style={styles.rotaTitulo}>
               Rota {index + 1} • {rota.duracao}
            </Text>

            {rota.linhas.map((linha: Linha, i: number) => (
              <Text key={i} style={styles.linha}>
                 {linha.linha}
                {"\n"}
                 {linha.origem}
                {"\n"}
                 {linha.destino}
              </Text>
            ))}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2E3249",
  },

  map: {
    flex: 1,
  },

  botaoNavegacao: {
    position: "absolute",
    bottom: 260,
    left: 20,
    right: 20,
    backgroundColor: "#4c74af", // verde para iniciar
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  botaoParar: {
    position: "absolute",
    bottom: 260,
    left: 20,
    right: 20,
    backgroundColor: "#E53935", // vermelho mais bonito
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  paradaProxima: {
    position: "absolute",
    top: 50,
    left: 10,
    right: 10,
    backgroundColor: "#2E3249",
    padding: 12,
    borderRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#444",
  },

  rotasContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#2E3249",
    maxHeight: 250,
    borderTopWidth: 1,
    borderTopColor: "#444",
  },

  rotaBox: {
    backgroundColor: "#3A3F5A",
    padding: 12,
    margin: 10,
    borderRadius: 10,
  },

  rotaSelecionada: {
    backgroundColor: "#50577A",
    borderWidth: 2,
    borderColor: "#8AB4F8",
  },

  rotaTitulo: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#FFFFFF",
    fontSize: 16,
  },

  linha: {
    fontSize: 16,
    marginBottom: 5,
    color: "#FFFFFF",
  },
});