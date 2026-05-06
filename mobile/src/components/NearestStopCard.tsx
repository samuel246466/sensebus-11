
import { View, Text, StyleSheet } from "react-native";

type Parada = {
  latitude: number;
  longitude: number;
};

export default function NearestStopCard({
  endereco,
}: {
  endereco: {
    linha1: string;
    linha2: string;
  } | null;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Parada mais próxima de você
      </Text>

      <View style={styles.card}>
        {endereco ? (
          <>
            <Text style={styles.main}>
              {endereco.linha1}
            </Text>

            <Text style={styles.sub}>
              {endereco.linha2}
            </Text>
          </>
        ) : (
          <Text style={styles.sub}>
            Buscando endereço...
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  title: {
    marginBottom: 8,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    elevation: 3,
    minHeight: 100, // melhor que height fixo
    width: "100%",
    justifyContent: "center",    
  },
  main: {
    fontWeight: "bold",
  fontSize: 16,
  color: "#000",
  },
  sub: {
 color: "#665",
  marginTop: 4,
  fontSize: 12,
  },
});