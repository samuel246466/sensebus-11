import { useState } from "react";

type Linha = {
  linha: string;
  origem: string;
  destino: string;
  tempo?: string;
  paradas?: number;
};

export function useBusRoutes() {
  const [linhas, setLinhas] = useState<Linha[]>([]);

  const buscarLinhas = async (userLocation: any, destino: any) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${userLocation.latitude},${userLocation.longitude}&destination=${destino.latitude},${destino.longitude}&mode=transit&key=${process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY}`
      );

      const data = await response.json();

      const linhasTemp: Linha[] = [];

      data.routes[0]?.legs[0]?.steps.forEach((step: any) => {
        if (step.travel_mode === "TRANSIT") {
          linhasTemp.push({
            linha: step.transit_details.line.short_name,
            origem: step.transit_details.departure_stop.name,
            destino: step.transit_details.arrival_stop.name,
            tempo: step.duration?.text,
            paradas: step.transit_details.num_stops,
          });
        }
      });

      setLinhas(linhasTemp);
    } catch (e) {
      console.log("Erro rotas:", e);
    }
  };

  return {
    linhas,
    buscarLinhas,
  };
}