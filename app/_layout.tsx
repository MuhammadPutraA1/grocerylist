import { Stack } from "expo-router";
import { PaperProvider, MD3DarkTheme } from "react-native-paper";
import { initDB } from "../lib/database";

initDB();

export default function RootLayout() {
  return (
    <PaperProvider theme={MD3DarkTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </PaperProvider>
  );
}