
import { View, Text, StyleSheet } from "react-native";

type Linha = {
  linha: string;
  origem: string;
  destino: string;
};

export default function AvailableBuses({
  linhas,
}: {
  linhas: Linha[];
}) {
  if (!linhas || linhas.length === 0) {
    return (
      <Text style={styles.empty}>
        Nenhum ônibus encontrado
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      {linhas.map((linha, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.linha}>
            🚌 {linha.linha}
          </Text>

          <Text style={styles.text}>
            📍 {linha.origem}
          </Text>

          <Text style={styles.text}>
            ➡️ {linha.destino}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  card: {
    backgroundColor: "#32384D",
    padding: 10,
    borderRadius: 10,
    marginTop: 6,
  },
  linha: {
    color: "white",
    fontWeight: "bold",
  },
  text: {
    color: "#ccc",
    fontSize: 12,
  },
  empty: {
    color: "#666",
  },
});