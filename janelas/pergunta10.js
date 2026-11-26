
import React, { useState } from "react";
import { Text, View, Button } from "react-native";
import { RadioButton } from "react-native-paper";
import { FontAwesome } from "@expo/vector-icons";
import casca from "../css/estilo";

export default function Pergunta10({ navigation, route }) {
  const { pontuacao1 } = route.params;
  const [resposta, setResposta] = useState("");
  const [respondido, setRespondido] = useState(false);

  const VerificarResposta = (value) => {
    if (!respondido) {
      setResposta(value);
      setRespondido(true);
    }
  };

  const novaPontuacao = pontuacao1 + (resposta === "c" ? 1 : 0);

  return (
    <View style={casca.container}>
      <FontAwesome name="question-circle" size={40} color="#2563eb" />

      <Text>Pergunta 10 de 10</Text>
      <Text>Qual tecla geralmente apaga o caractere à esquerda do cursor?</Text>

      <RadioButton.Group onValueChange={VerificarResposta} value={resposta}>
        <RadioButton.Item label="Enter" value="a" disabled={respondido} />
        <RadioButton.Item label="Shift" value="b" disabled={respondido} />
        <RadioButton.Item label="Backspace" value="c" disabled={respondido} />
        <RadioButton.Item label="Caps Lock" value="d" disabled={respondido} />
      </RadioButton.Group>

      <Text>Pontuação - {novaPontuacao}</Text>

      <Button
        title="Ver resultado"
        disabled={!respondido}
        onPress={() => navigation.navigate("Resultado", {
          pontuacao1: novaPontuacao
        })}
      />
    </View>
  );
}
