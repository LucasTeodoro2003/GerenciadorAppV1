import { View, Text, StyleSheet, Alert } from "react-native";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { useState } from "react";

const styles = StyleSheet.create({
  titlehome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 32,
    backgroundColor: "black",
    gap: 16,
  },
});

export default function Home() {
  const [name, setName] = useState("Lucas");
  function handleMessage(name: string) {
    Alert.alert(`Salve! ${name}`);
    console.log(`Funcionou, ${name}!`);
  }

  return (
    <View className="flex-1 justify-center bg-black p-2 gap-2">
      <Text className="text-white text-2xl font-bold">Ola, {name}</Text>
      <Button name={name} onPress={handleMessage} />
      <Input onChangeText={(text) => setName(text)} />
    </View>
  );
}
