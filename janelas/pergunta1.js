
import React, { useState } from "react";
import { Text, View, Button } from "react-native";
import { RadioButton } from "react-native-paper";
import { FontAwesome } from "@expo/vector-icons";
import casca from "../css/estilo";

export default function Pergunta1({ navigation }) {
  const [pontuacao1, setPontuacao1] = useState(0);
  const [resposta, setResposta] = useState("");
  const [respondido, setRespondido] = useState(false);

  const VerificarResposta = (value) => {
    if (!respondido) {
      setResposta(value);
      setRespondido(true);
      if (value === "a") setPontuacao1(1);
    }
  };

  return (
    <View style={casca.container}>
      <FontAwesome name="question-circle" size={40} color="#2563eb" />

      <Text>Pergunta 1 de 10</Text>
      <Text>O que é hardware?</Text>

      <RadioButton.Group
        onValueChange={VerificarResposta}
        value={resposta}
      >
        <RadioButton.Item label="Parte física do computador" value="a" disabled={respondido} />
        <RadioButton.Item label="Programas do computador" value="b" disabled={respondido} />
        <RadioButton.Item label="Sistema operacional" value="c" disabled={respondido} />
        <RadioButton.Item label="Um navegador" value="d" disabled={respondido} />
      </RadioButton.Group>

      <Text>Pontuação - {pontuacao1}</Text>

      <Button
        title="Avançar"
        disabled={!respondido}
        onPress={() => navigation.navigate("P2", {
          pontuacao1: pontuacao1
        })}
      />
    </View>
  );
}
