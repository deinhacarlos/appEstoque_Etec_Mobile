import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { updateProdutos} from "./Api";

export default function Alterar({ route, navigation }) {
  const { produtos } = route.params;
  const [nome, setNome] = useState(produtos.nome);
  const [marca, setMarca] = useState(produtos.marca);
  const [preco, setPreco] = useState(produtos.preco);

  const handleUpdate = () => {
    const updatedData = {
      nome,
      marca,
      preco,
    };

    Alert.alert(
      "Confirmação",
      "Tem certeza de que deseja alterar este Produto?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Alterar",
   
          onPress: async () => {
            try {
              const success = await updateProdutos(produtos.id, updatedData);

              if (success) {
                Alert.alert("Sucesso!", "Produto alterado com êxito!", [
                  { text: "OK", onPress: () => navigation.navigate("Home") },
                ]);
              } else {
                Alert.alert("Erro", "Falha ao alterar o produto.");
              }
            } catch (error) {
              console.error(error);
              Alert.alert("Erro", "Ocorreu um erro na comunicação com a API.");
            }
          },
        },
      ]
    );
  };

  return (
    <View>
      <TextInput placeholder="Produto" value={nome} onChangeText={setNome} />
      <TextInput placeholder="Marca" value={marca} onChangeText={setMarca} />
      <TextInput placeholder="Preco" value={preco} onChangeText={setPreco} />

      <Button title="Alterar" onPress={handleUpdate} />
    </View>
  );
}