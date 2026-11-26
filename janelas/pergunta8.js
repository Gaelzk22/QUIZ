
import React, { useState } from "react";
import { Text, View, Button } from "react-native";
import { RadioButton } from "react-native-paper";
import { FontAwesome } from "@expo/vector-icons";
import casca from "../css/estilo";

export default function Pergunta8({ navigation, route }) {
  const { pontuacao1 } = route.params;
  const [resposta, setResposta] = useState("");
  const [respondido, setRespondido] = useState(false);

  const VerificarResposta = (value) => {
    if (!respondido) {
      setResposta(value);
      setRespondido(true);
    }
  };

  const novaPontuacao = pontuacao1 + (resposta === "a" ? 1 : 0);

  return (
    <View style={casca.container}>
      <FontAwesome name="question-circle" size={40} color="#2563eb" />

      <Text>Pergunta 8 de 10</Text>
      <Text>Qual destes é um dispositivo de armazenamento?</Text>

      <RadioButton.Group onValueChange={VerificarResposta} value={resposta}>
        <RadioButton.Item label="Pendrive" value="a" disabled={respondido} />
        <RadioButton.Item label="Monitor" value="b" disabled={respondido} />
        <RadioButton.Item label="Caixa de som" value="c" disabled={respondido} />
        <RadioButton.Item label="Webcam" value="d" disabled={respondido} />
      </RadioButton.Group>

      <Text>Pontuação - {novaPontuacao}</Text>

      <Button title="Avançar" disabled={!respondido}
        onPress={() => navigation.navigate("P9", { pontuacao1: novaPontuacao })}
      />
    </View>
  );
}
