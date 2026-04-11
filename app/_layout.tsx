import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Tab Navigation */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* Create Preset Screen */}
      <Stack.Screen
        name="(stack)/CreatePresetScreen"options={{ title: "Create Preset" }}
      />
    </Stack>
  );
}
