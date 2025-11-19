import { Text, View } from 'react-native';

export default function SettingsScreen () {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold mb-4">Settings Screen</Text>
      <Text className="text-gray-600">Adjust your preferences</Text>
    </View>
  );
}
