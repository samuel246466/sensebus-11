import { useState } from "react";

type Linha = {
  linha: string;
  origem: string;
  destino: string;
};

export function useRoutes() {
  const [rotas, setRotas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const buscarRotas = async (
    origem: { latitude: number; longitude: number },
    destino: string
  ) => {
    try {
      setLoading(true);

      //  GEOCODING
      const geoRes = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${destino}&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const geoData = await geoRes.json();

      if (!geoData.results.length) return;

      const destinoCoords = geoData.results[0].geometry.location;

      // 🔥 DIRECTIONS
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${origem.latitude},${origem.longitude}&destination=${destinoCoords.lat},${destinoCoords.lng}&mode=transit&alternatives=true&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await res.json();

      const rotasFormatadas: any[] = [];

      data.routes.forEach((rota: any, index: number) => {
        const steps = rota.legs[0].steps;

        const linhas: Linha[] = [];

        steps.forEach((step: any) => {
          if (step.travel_mode === "TRANSIT") {
            linhas.push({
              linha: step.transit_details.line.short_name,
              origem: step.transit_details.departure_stop.name,
              destino: step.transit_details.arrival_stop.name,
            });
          }
        });

        rotasFormatadas.push({
          id: index,
          duracao: rota.legs[0].duration.text,
          distancia: rota.legs[0].distance.text,
          linhas,
        });
      });

      setRotas(rotasFormatadas);
    } catch (err) {
      console.log("Erro rotas:", err);
    } finally {
      setLoading(false);
    }
  };

  return { rotas, buscarRotas, loading };
}