// apps/mobile/src/services/speech/voiceNative.js

import Voice from '@react-native-voice/voice';

class VoiceNative {
  constructor() {
    this.callback = null;

    Voice.onSpeechResults = this.onSpeechResults.bind(this);
    Voice.onSpeechError = this.onSpeechError.bind(this);
  }

  onSpeechResults(event) {
    const texto = event.value?.[0];

    if (texto && this.callback) {
      this.callback(texto);
    }
  }

  onSpeechError(error) {
    console.error("Erro de voz:", error);
  }

  async startListening(callback) {
    this.callback = callback;

    try {
      await Voice.start('pt-BR');
    } catch (e) {
      console.error("Erro ao iniciar voz:", e);
    }
  }

  async stopListening() {
    try {
      await Voice.stop();
    } catch (e) {
      console.error("Erro ao parar voz:", e);
    }
  }
}

export default new VoiceNative();