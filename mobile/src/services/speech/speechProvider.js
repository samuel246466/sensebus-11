// apps/mobile/src/services/speech/speechProvider.js

export default class SpeechProvider {
  async startListening(callback) {
    throw new Error("startListening não implementado");
  }

  async stopListening() {
    throw new Error("stopListening não implementado");
  }
}