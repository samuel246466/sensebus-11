// import { z } from "zod";
// import interpretarComIA from "../../integrations/openai/openaiClient.js";

// export default async function interpretar(texto) {

//   const schema = z.object({
//     intencao: z.enum([
//       "ir_para_destino",
//       "parar",
//       "status",
//       "ajuda",
//       "erro"
//     ]),
//     destino: z.string().nullable(),
//     confianca: z.number().min(0).max(1)
//   });

//   try {
//     const resposta = await interpretarComIA(texto);

//     console.log("IA respondeu:", resposta); // debug importante

//     const json = JSON.parse(resposta.trim());

//     return schema.parse(json);

//   } catch (erro) {
//     console.error("Erro no interpretador:", erro);

//     return {
//       intencao: "erro",
//       destino: null,
//       confianca: 0
//     };
//   }
// }

import { z } from "zod";
import interpretarComIA from "../../integrations/openai/openaiClient.js";

export default async function interpretar(texto) {

  const schema = z.object({
    intencao: z.enum([
      "ir_para_destino",
      "selecionar_rota", // 🔥 NOVO
      "parar",
      "status",
      "ajuda",
      "erro"
    ]),
    destino: z.string().nullable(),
    indiceRota: z.number().nullable(), // 🔥 NOVO
    confianca: z.number().min(0).max(1)
  });

  try {
    const resposta = await interpretarComIA(texto);

    console.log("IA respondeu:", resposta);

    const json = JSON.parse(resposta.trim());

    return schema.parse(json);

  } catch (erro) {
    console.error("Erro no interpretador:", erro);

    return {
      intencao: "erro",
      destino: null,
      indiceRota: null,
      confianca: 0
    };
  }
}