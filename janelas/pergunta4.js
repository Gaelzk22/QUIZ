
import React, { useState } from "react";
import { Text, View, Button } from "react-native";
import { RadioButton } from "react-native-paper";
import { FontAwesome } from "@expo/vector-icons";
import casca from "../css/estilo";

export default function Pergunta4({ navigation, route }) {
  const { pontuacao1 } = route.params;
  const [resposta, setResposta] = useState("");
  const [respondido, setRespondido] = useState(false);

  const VerificarResposta = (value) => {
    if (!respondido) {
      setResposta(value);
      setRespondido(true);
    }
  };

  const novaPontuacao = pontuacao1 + (resposta === "b" ? 1 : 0);

  return (
    <View style={casca.container}>
      <FontAwesome name="question-circle" size={40} color="#2563eb" />

      <Text>Pergunta 4 de 10</Text>
      <Text>Qual equipamento é usado para imprimir documentos?</Text>

      <RadioButton.Group onValueChange={VerificarResposta} value={resposta}>
        <RadioButton.Item label="Monitor" value="a" disabled={respondido} />
        <RadioButton.Item label="Impressora" value="b" disabled={respondido} />
        <RadioButton.Item label="Mouse" value="c" disabled={respondido} />
        <RadioButton.Item label="Teclado" value="d" disabled={respondido} />
      </RadioButton.Group>

      <Text>Pontuação - {novaPontuacao}</Text>

      <Button title="Avançar" disabled={!respondido}
        onPress={() => navigation.navigate("P5", { pontuacao1: novaPontuacao })}
      />
    </View>
  );
}
