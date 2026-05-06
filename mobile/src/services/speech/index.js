import * as Speech from "expo-speech-recognition";

const voiceNative = {
  async startListening(onResult) {
    try {
      const permission = await Speech.requestPermissionsAsync();

      if (!permission.granted) {
        throw new Error("Permissão de microfone negada");
      }

      Speech.startListening({
        lang: "pt-BR",
        interimResults: false,

        onResult: (result) => {
          const texto = result.value?.[0] || "";
          onResult(texto);
        },

        onError: (error) => {
          console.log("Erro no reconhecimento:", error);
        }
      });

    } catch (err) {
      console.log("Erro startListening:", err);
    }
  },

  stopListening() {
    Speech.stopListening();
  }
};

export default voiceNative;