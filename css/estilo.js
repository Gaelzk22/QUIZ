
import { StyleSheet } from "react-native";

const casca = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#10172A",
    padding: 20,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    width: "100%",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  topo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  progresso: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "bold",
  },

  titulo: {
    color: "#172554",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },

  pergunta: {
    color: "#334155",
    fontSize: 19,
    fontWeight: "600",
    marginBottom: 20,
    lineHeight: 28,
  },

  alternativa: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  pontuacao: {
    color: "#2563EB",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 22,
  },

  botao: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default casca;
