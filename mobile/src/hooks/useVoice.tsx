import { useState } from "react";
import { gravarAudio, pararGravacao } from "../services/speech/voiceRecorder";

export function useVoice() {
  const [recording, setRecording] = useState<any>(null);

  const start = async () => {
    const rec = await gravarAudio();
    setRecording(rec);
  };

  const stop = async () => {
    if (!recording) return null;

    const uri = await pararGravacao(recording);
    setRecording(null);

    return uri;
  };

  return { start, stop, recording };
}