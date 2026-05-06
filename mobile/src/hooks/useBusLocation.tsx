
// import { useEffect, useState } from "react";
// import * as Location from "expo-location";

// type Coordenadas = {
//   latitude: number;
//   longitude: number;
// };

// type Endereco = {
//   linha1: string;
//   linha2: string;
// };

// export function useBusLocation() {
//   const [userLocation, setUserLocation] = useState<Coordenadas | null>(null);

//   const [paradaLocation, setParadaLocation] = useState<Coordenadas | null>(null);

//   const [enderecoParada, setEnderecoParada] = useState<Endereco | null>(null);

//   useEffect(() => {
//     getUserLocation();
//   }, []);

//   const getUserLocation = async () => {
//     try {
//       const { status } = await Location.requestForegroundPermissionsAsync();

//       if (status !== "granted") {
//         console.log("Permissão negada");
//         return;
//       }

//       const location = await Location.getCurrentPositionAsync({});

//       const coords = {
//         latitude: location.coords.latitude,
//         longitude: location.coords.longitude,
//       };

//       setUserLocation(coords);

//       // 🔥 SIMULA PARADA PRÓXIMA (depois você troca por API real)
//       const paradaFake = {
//         latitude: coords.latitude + 0.001,
//         longitude: coords.longitude + 0.001,
//       };

//       setParadaLocation(paradaFake);

//       await buscarEndereco(paradaFake);

//     } catch (error) {
//       console.log("Erro ao pegar localização:", error);
//     }
//   };

//   const buscarEndereco = async (parada: Coordenadas) => {
//     try {
//       const resultado = await Location.reverseGeocodeAsync(parada);

//       if (resultado.length > 0) {
//         const r = resultado[0];

//         const linha1 = `${r.street || ""} ${r.name || ""} ${r.streetNumber || ""}`.trim();
//         const linha2 = `${r.district || ""}, ${r.city || ""} ${r.region || ""}`.trim();

//         setEnderecoParada({
//           linha1,
//           linha2,
//         });
//       }
//     } catch (e) {
//       console.log("Erro ao buscar endereço:", e);
//     }
//   };

//   return {
//     userLocation,
//     paradaLocation, // 🔥 AGORA TEM COORDENADA REAL DA PARADA
//     enderecoParada,
//   };
// }

import { useEffect, useState } from "react";
import * as Location from "expo-location";

type Coordenadas = {
  latitude: number;
  longitude: number;
};

type Endereco = {
  linha1: string;
  linha2: string;
};

export function useBusLocation() {
  const [userLocation, setUserLocation] = useState<Coordenadas | null>(null);
  const [paradaLocation, setParadaLocation] = useState<Coordenadas | null>(null);
  const [enderecoParada, setEnderecoParada] = useState<Endereco | null>(null);

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") return;

      const location = await Location.getCurrentPositionAsync({});

      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      setUserLocation(coords);

      const paradaFake = {
        latitude: coords.latitude + 0.001,
        longitude: coords.longitude + 0.001,
      };

      await atualizarParada(paradaFake);

    } catch (error) {
      console.log(error);
    }
  };

  const atualizarParada = async (coords: Coordenadas) => {
    setParadaLocation(coords);
    await buscarEndereco(coords);
  };

  const buscarEndereco = async (coords: Coordenadas) => {
    try {
      const resultado = await Location.reverseGeocodeAsync(coords);

      if (resultado.length > 0) {
        const r = resultado[0];

        setEnderecoParada({
          linha1: `${r.street || ""} ${r.name || ""} ${r.streetNumber || ""}`.trim(),
          linha2: `${r.district || ""}, ${r.city || ""} ${r.region || ""}`.trim(),
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  return {
    userLocation,
    paradaLocation,
    enderecoParada,
    atualizarParada,
  };
}