import AntDesign from '@expo/vector-icons/AntDesign';
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ 
          title: 'Principal',
          headerShown: false,
          tabBarIcon: () => <AntDesign name="android" size={24} color="#43ff0f" /> 
        }}
      />

      <Tabs.Screen
        name="exemplos"
        options={{ title: 'Exemplos' }}
      />

      <Tabs.Screen
        name="exercicios"
        options={{ title: 'Exercícios' }}
      />
    </Tabs>
  )
}
