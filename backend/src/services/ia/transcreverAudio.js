// import OpenAI from "openai";
// import fs from "fs";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export default async function transcreverAudio(filePath) {
//   const response = await openai.audio.transcriptions.create({
//     file: fs.createReadStream(filePath),
//     model: "gpt-4o-mini-transcribe"
//   });

//   return response.text;
// }

//

import OpenAI from "openai";
import fs from "fs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function transcreverAudio(filePath) {
  try {
    console.log(" Transcrevendo arquivo:", filePath);

    if (!fs.existsSync(filePath)) {
      console.log(" Arquivo não encontrado:", filePath);
      return null;
    }

    const response = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: "gpt-4o-mini-transcribe",
    });

    console.log(" Resposta da transcrição:", response);

    return response.text;

  } catch (error) {
    console.error(" Erro ao transcrever:", error);
    return null;
  }
}