import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: 'Principal' }}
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
