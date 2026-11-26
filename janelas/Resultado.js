
import React from "react";
import { Text, View, Button } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import casca from "../css/estilo";

export default function Resultado({ navigation, route }) {
  const { pontuacao1 } = route.params;

  return (
    <View style={casca.container}>
      <FontAwesome name="trophy" size={60} color="#eab308" />

      <Text style={{ fontSize: 26, fontWeight: "bold", margin: 20 }}>
        Quiz finalizado!
      </Text>

      <Text style={{ fontSize: 22 }}>
        Você acertou {pontuacao1} de 10 perguntas!
      </Text>

      <Button
        title="Voltar ao início"
        onPress={() => navigation.navigate("Home")}
      />
    </View>
  );
}
