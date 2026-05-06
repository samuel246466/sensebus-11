import { View, Text, StyleSheet } from "react-native";

type Props = {
  duracao: string;
  distancia: string;
  passos: any[];
  selecionado?: boolean;
  onSelect?: () => void;
};

export default function RouteCard({
  duracao,
  distancia,
  passos,
  selecionado,
  onSelect,
}: Props) {
  return (
    <View
      style={[
        styles.card,
        selecionado && styles.selectedCard,
      ]}
    >
      {/* HEADER (igual BusCard) */}
      <View style={styles.header}>
        <Text style={styles.linha}> {duracao}</Text>
        <Text style={styles.tempo}>{distancia}</Text>
      </View>

      {/* DETALHES */}
      <View style={styles.body}>
        {passos?.map((p: any, index: number) => (
          <View key={index} style={styles.step}>
            <Text style={styles.bus}>
               {p.transit_details?.line?.short_name}
            </Text>

            <Text style={styles.parada}>
               {p.transit_details?.departure_stop?.name}
            </Text>

            <Text style={styles.parada}>
               {p.transit_details?.arrival_stop?.name}
            </Text>
          </View>
        ))}
      </View>

      {/* BOTÃO */}
      <Text style={styles.select} onPress={onSelect}>
        Selecionar rota
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#32384D",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 4,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: "#007AFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  linha: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#fff6f6",
    
  },

  tempo: {
    color: "#fff6f6",
  },

  body: {
    marginTop: 6,
  },

  step: {
    marginBottom: 6,
  },

  bus: {
    fontWeight: "600",
    color: "#fff6f6",
    fontSize: 24,
  },

  parada: {
    fontSize: 18,
    color: "#ffffff",
  },

  select: {
    marginTop: 10,
    color: "#4277b1",
    fontWeight: "600",
    backgroundColor: "#434b6e",
    width: 120,
    height:20,
    borderRadius: 12,
  },
});