import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function interpretarComIA(texto) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `
Você é um sistema de interpretação de comandos de transporte.

Responda APENAS com JSON válido.
NUNCA escreva nada fora do JSON.

Formato:
{
  "intencao": "ir_para_destino | parar | status | ajuda",
  "destino": string ou null,
  "confianca": número entre 0 e 1
}
`
      },
      {
        role: "user",
        content: `Texto do usuário: "${texto}"`
      }
    ]
  });

  return response.choices[0].message.content;
}