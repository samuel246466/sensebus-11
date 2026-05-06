

import { Audio } from 'expo-av';

//  INICIAR GRAVAÇÃO
export async function gravarAudio() {
  try {
    const permission = await Audio.requestPermissionsAsync();

    if (permission.status !== "granted") {
      console.log(" Permissão de microfone negada");
      return null;
    }

    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    const recording = new Audio.Recording();

    await recording.prepareToRecordAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY
    );

    await recording.startAsync();

    console.log(" Gravando...");

    return recording;

  } catch (err) {
    console.error(" Erro ao gravar:", err);
    return null; //  ESSENCIAL (resolve seu erro TS)
  }
}

// PARAR GRAVAÇÃO
export async function pararGravacao(recording) {
  try {
    await recording.stopAndUnloadAsync();

    const uri = recording.getURI();

    if (!uri) {
      console.log(" Falha ao obter áudio");
      return null;
    }

    console.log(" Áudio salvo em:", uri);

    return uri;

  } catch (err) {
    console.error(" Erro ao parar gravação:", err);
    return null;
  }
}