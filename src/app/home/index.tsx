import { Text, View } from "react-native";
import Calendarhome from "../../components/calendar";

export default function Home() {
  return (
    <View className="flex-1 justify-center bg-black p-2 gap-2">
      <Text className="text-white">Lucas</Text>
      <Calendarhome />
    </View>
  );
}
