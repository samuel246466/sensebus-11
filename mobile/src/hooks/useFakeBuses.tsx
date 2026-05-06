// import { useEffect, useState } from "react";

// type Bus = {
//   linha: string;
//   destino: string;
//   tempo: number; // em minutos
//   paradas: number;
// };

// export function useFakeBuses() {
//   const [buses, setBuses] = useState<Bus[]>([
//     { linha: "213", destino: "Distrito I", tempo: 2, paradas: 3 },
//     { linha: "215", destino: "Ceasa", tempo: 16, paradas: 7 },
//     { linha: "706", destino: "Ceasa", tempo: 12, paradas: 6 },
//     { linha: "355", destino: "Terminal 5", tempo: 82, paradas: 28 }, // 1h22 = 82 min
//   ]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBuses((prev) =>
//         prev.map((bus) => {
//           // já chegou
//           if (bus.tempo <= 0) {
//             return { ...bus, tempo: 0, paradas: 0 };
//           }

//           const novoTempo = bus.tempo - 1;

//           // a cada 2 minutos → -1 parada
//           const reduzirParada = novoTempo % 2 === 0;

//           return {
//             ...bus,
//             tempo: novoTempo,
//             paradas:
//               reduzirParada && bus.paradas > 0
//                 ? bus.paradas - 1
//                 : bus.paradas,
//           };
//         })
//       );
//     }, 60000); // 1 minuto real

//     return () => clearInterval(interval);
//   }, []);

//   return { buses };
// }

// import { useEffect, useState } from "react";

// type Bus = {
//   linha: string;
//   destino: string;
//   tempo: number; // minutos
//   paradas: number;
// };

// export function useFakeBuses() {
//   const [buses, setBuses] = useState<Bus[]>([
//     { linha: "213", destino: "Distrito I", tempo: 2, paradas: 3 },
//     { linha: "215", destino: "Ceasa", tempo: 16, paradas: 7 },
//     { linha: "706", destino: "Ceasa", tempo: 12, paradas: 6 },
//     { linha: "355", destino: "Terminal 5", tempo: 82, paradas: 28 },
//   ]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBuses((prev) =>
//         prev.map((bus) => {
//           // já chegou
//           if (bus.tempo <= 0) {
//             return { ...bus, tempo: 0, paradas: 0 };
//           }

//           const novoTempo = bus.tempo - 1;

//           // a cada 2 minutos → -1 parada
//           const reduzirParada = novoTempo % 2 === 0;

//           return {
//             ...bus,
//             tempo: novoTempo,
//             paradas:
//               reduzirParada && bus.paradas > 0
//                 ? bus.paradas - 1
//                 : bus.paradas,
//           };
//         })
//       );
//     }, 60000); // 1 minuto real

//     return () => clearInterval(interval);
//   }, []);

//   return { buses };
// }

import { useEffect, useState } from "react";

type Bus = {
  linha: string;
  destino: string;
  tempo: number; // minutos
  paradas: number;
  estado?: "normal" | "agora" | "espera1" | "espera2";
};

export function useFakeBuses() {
  const [buses, setBuses] = useState<Bus[]>([
    { linha: "213", destino: "Distrito I", tempo: 2, paradas: 3 },
    { linha: "215", destino: "Ceasa", tempo: 16, paradas: 7 },
    { linha: "706", destino: "Ceasa", tempo: 12, paradas: 6 },
    { linha: "355", destino: "Terminal 5", tempo: 82, paradas: 28 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses((prev) =>
        prev.map((bus) => {
          // 🚨 ESTADO AGORA
          if (bus.tempo <= 0) {
            // 1º ciclo de espera
            if (!bus.estado || bus.estado === "normal") {
              return { ...bus, tempo: 0, paradas: 0, estado: "agora" };
            }

            // 2º minuto
            if (bus.estado === "agora") {
              return { ...bus, estado: "espera1" };
            }

            // 3º minuto
            if (bus.estado === "espera1") {
              return { ...bus, estado: "espera2" };
            }

            // 🔁 REINICIA
            if (bus.estado === "espera2") {
              return {
                ...bus,
                tempo: 33,
                paradas: 23,
                estado: "normal",
              };
            }
          }

          // ⏱ funcionamento normal
          const novoTempo = bus.tempo - 1;
          const reduzirParada = novoTempo % 2 === 0;

          return {
            ...bus,
            tempo: novoTempo,
            paradas:
              reduzirParada && bus.paradas > 0
                ? bus.paradas - 1
                : bus.paradas,
            estado: "normal",
          };
        })
      );
    }, 60000); // 1 min real

    return () => clearInterval(interval);
  }, []);

  return { buses };
}