import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';

export default function TabLayout () {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#007AFF',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <TabBarIcon name="person" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <TabBarIcon name="settings" color={color} />,
        }}
      />
    </Tabs>
  );
}

// Simple icon component using text
function TabBarIcon ({ name, color }: { name: string; color: string }) {
  const icons: { [key: string]: string } = {
    home: '🏠',
    person: '👤',
    settings: '⚙️',
  };

  return (
    <View>
      <Text style={{ color, fontSize: 24 }}>{icons[name]}</Text>
    </View>
  );
}
