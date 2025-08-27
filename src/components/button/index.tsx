import { TouchableOpacity, TouchableOpacityProps, Text, Alert } from "react-native";
import { styles } from "./style";

interface ButtonProps{
  name: string;
  onPress: (name:string) => void
}

export function Button({ name, onPress,}: ButtonProps) {
  return (
    <TouchableOpacity style={styles.button} activeOpacity={0.4} onPress={() => onPress(name)}>
      <Text style={styles.title}>Clique Aqui, {name}</Text>
    </TouchableOpacity>
  );
}