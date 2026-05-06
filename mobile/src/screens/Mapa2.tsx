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

export default function Mapa2() {
  const { destino } = useLocalSearchParams<{ destino?: string }>();

  const mapRef = useRef<MapView>(null);

  const [modoNavegacao, setModoNavegacao] = useState(false);
  const [watchId, setWatchId] = useState<any>(null);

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

  // 🔥 NOVO → TODAS AS POLYLINES
  const [rotasPolyline, setRotasPolyline] = useState<any[][]>([]);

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
    }
  }, [userLocation]);

  // 📍 LOCALIZAÇÃO
  const getUserLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    const location = await Location.getCurrentPositionAsync({});

    setUserLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });
  };

  // 🎯 DESTINO
  const buscarDestino = async (destino: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${destino}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await response.json();

      if (data.results.length > 0) {
        const loc = data.results[0].geometry.location;

        setLocation({
          latitude: loc.lat,
          longitude: loc.lng,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 🧭 BUSCAR ROTAS
  const buscarRotaOnibus = async () => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${userLocation.latitude},${userLocation.longitude}&destination=${location.latitude},${location.longitude}&mode=transit&alternatives=true&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await response.json();

      const rotasTemp: any[] = [];
      const polylinesTemp: any[][] = [];

      data.routes.forEach((rota: any, index: number) => {
        const steps = rota.legs[0].steps;

        const linhas: Linha[] = [];
        const paradasTemp: Parada[] = [];

        steps.forEach((step: any) => {
          if (step.travel_mode === "TRANSIT") {
            const partida = step.transit_details.departure_stop;
            const chegada = step.transit_details.arrival_stop;

            linhas.push({
              linha: step.transit_details.line.short_name,
              origem: partida.name,
              destino: chegada.name,
            });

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

        // 🔥 POLYLINE DE CADA ROTA
        const points = polyline.decode(
          rota.overview_polyline.points
        );

        const coords = points.map((point: any) => ({
          latitude: point[0],
          longitude: point[1],
        }));

        polylinesTemp.push(coords);

        rotasTemp.push({
          id: index,
          duracao: rota.legs[0].duration.text,
          distancia: rota.legs[0].distance.text,
          linhas,
          paradas: paradasTemp,
        });
      });

      setRotas(rotasTemp);
      setRotasPolyline(polylinesTemp);

      if (rotasTemp.length > 0) {
        selecionarRota(0, rotasTemp);
      }

    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 SELECIONAR ROTA
  const selecionarRota = (index: number, lista = rotas) => {
    setRotaSelecionada(index);

    const rota = lista[index];
    if (!rota) return;

    setParadas(rota.paradas);
    encontrarParadaMaisProxima(rota.paradas);
  };

  // 📍 PARADA MAIS PRÓXIMA
  const encontrarParadaMaisProxima = (paradasLista: Parada[]) => {
    let menor = Infinity;
    let parada = null;

    paradasLista.forEach((p) => {
      const d = Math.hypot(
        userLocation.latitude - p.latitude,
        userLocation.longitude - p.longitude
      );

      if (d < menor) {
        menor = d;
        parada = p;
      }
    });

    setParadaProxima(parada);
  };

  // 🚀 INICIAR NAVEGAÇÃO
  const iniciarPercurso = async () => {
    setModoNavegacao(true);

    const watcher = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000,
        distanceInterval: 5,
      },
      (loc) => {
        setUserLocation({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });
      }
    );

    setWatchId(watcher);
  };

  const pararPercurso = () => {
    if (watchId) watchId.remove();
    setModoNavegacao(false);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        region={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* 👤 USUÁRIO */}
        <Marker coordinate={userLocation} title="Você" pinColor="blue" />

        {/* 🎯 DESTINO */}
        <Marker coordinate={location} title="Destino" />

        {/* 🛑 PARADAS */}
        {paradas.map((p, i) => (
          <Marker
            key={i}
            coordinate={p}
            title={p.titulo}
            pinColor="green"
          />
        ))}

        {/* 🔥 TODAS AS ROTAS */}
        {rotasPolyline.map((coords, index) => (
          <Polyline
            key={index}
            coordinates={coords}
            strokeWidth={rotaSelecionada === index ? 6 : 3}
            strokeColor={
              rotaSelecionada === index ? "#007AFF" : "#999"
            }
          />
        ))}
      </MapView>

      {/* 🚀 BOTÃO */}
      {!modoNavegacao ? (
        <TouchableOpacity
          style={styles.botaoNavegacao}
          onPress={iniciarPercurso}
        >
          <Text style={styles.textoBotao}>Iniciar Percurso</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.botaoParar}
          onPress={pararPercurso}
        >
          <Text style={styles.textoBotao}>Parar Percurso</Text>
        </TouchableOpacity>
      )}

      {/* 📋 LISTA DE ROTAS */}
      <ScrollView style={styles.rotasContainer}>
        {rotas.map((rota, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.rotaBox,
              rotaSelecionada === index && styles.rotaSelecionada,
            ]}
            onPress={() => selecionarRota(index)}
          >
            <Text style={styles.rotaTitulo}>
              🗺️ Rota {index + 1} • {rota.duracao}
            </Text>

            {rota.linhas.map((l: Linha, i: number) => (
              <Text key={i} style={styles.linha}>
                🚌 {l.linha}
                {"\n"}📍 {l.origem}
                {"\n"}➡️ {l.destino}
              </Text>
            ))}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },

  botaoNavegacao: {
    position: "absolute",
    bottom: 260,
    left: 20,
    right: 20,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  botaoParar: {
    position: "absolute",
    bottom: 260,
    left: 20,
    right: 20,
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#2E3249",
    fontWeight: "bold",
  },

  rotasContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#2E3249",
    maxHeight: 250,
  },

  rotaBox: {
    backgroundColor: "#2E3249",
    padding: 10,
    margin: 10,
    borderRadius: 10,
  },

  rotaSelecionada: {
    backgroundColor: "#2E3249",
    borderWidth: 2,
    borderColor: "#007AFF",
  },

  rotaTitulo: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  linha: {
    fontSize: 12,
    marginBottom: 5,
  },
});