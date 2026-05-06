import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
import { View, Text, Button, Vibration } from "react-native";
import { useState } from "react";
import { gravarAudio, pararGravacao } from "../../src/services/speech/voiceRecorder";

export default function HomeScreen() {


  const [recording, setRecording] = useState<Audio.Recording | null>(null);

const testarVibracao = () => {
 console.log(" Vibrando...");
 Vibration.vibrate([0, 500, 200, 500]);
 };
  
  const falar = (texto: string) => {
  Speech.speak(texto, {
    language: "pt-BR",
    pitch: 1,
    rate: 0.9
  });
  };

  //  TESTE IA (mantém)
  const testarIA = async () => {
    console.log(" Chamando IA...");

    const res = await fetch("http://192.168.100.21:3000/api/v1/interpretar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        texto: "quero ir para o shopping amazonas"
      })
    });

    const data = await res.json();

    console.log(" IA respondeu:", data);
    alert(JSON.stringify(data, null, 2));
  };

  const router = useRouter(); // TESTE DO MAPA

  //  INICIA GRAVAÇÃAO
  const iniciarGravacao = async () => {
    console.log(" Iniciando gravação...");

    const rec = await gravarAudio();

    if (!rec) {
      console.log(" Falha ao iniciar gravação");
      return;
    }

    setRecording(rec);
  };

  //  PARAR + ENVIAR + TRANSCRIBIR
  const pararGravacaoHandler = async () => {
    if (!recording) {
      console.log(" Nenhuma gravação ativa");
      return;
    }

    const uri = await pararGravacao(recording);

    console.log(" Áudio pronto:", uri);

    setRecording(null);

    if (!uri) {
      console.log(" URI inválida");
      return;
    }

    try {
      console.log(" Enviando áudio pro backend...");

      const formData = new FormData();

      formData.append("audio", {
        uri: uri,
        name: "audio.m4a",
        type: "audio/m4a",
      } as any);

const res = await fetch("http://192.168.100.21:3000/api/v1/audio/transcrever", {
  method: "POST",
  headers: {
    "Content-Type": "multipart/form-data",
  },
  body: formData,
});

      const data = await res.json();

      console.log(" Texto transcrito:", data.texto);

      alert("Você falou: " + data.texto);

      //  EXTRA: já manda pra IA
      const resIA = await fetch("http://192.168.100.21:3000/api/v1/interpretar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ texto: data.texto })
      });

const dataIA = await resIA.json();

console.log(" IA:", dataIA);
alert("IA: " + JSON.stringify(dataIA, null, 2));

router.push({
  pathname: "/mapa",
  params: {
    destino: dataIA.destino
  }
});

    } catch (err) {
      console.error(" Erro ao enviar áudio:", err);
      alert("Erro ao processar áudio");
    }
  };

  return (
    <View style={{ marginTop: 100 }}>
      <Text>SenseBus </Text>

      <Button title="Testar IA" onPress={testarIA} />

      <Text style={{ marginTop: 20 }}> Voz</Text>

      <Button title="Gravar" onPress={iniciarGravacao} />
      <Button title="Parar" onPress={pararGravacaoHandler} />
      <Button title="Testar Voz" onPress={() => falar("Olá, para onde você deseja ir?")} />
      <Button title="Abrir Mapa"onPress={() => router.push("/mapa")} />
      <Button title="Testar Vibração" onPress={testarVibracao} />

    </View>
  );
}