import { AuthProvider } from "@/context/authContext";
import { useFonts } from "expo-font"; // 1. Import useFonts
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen"; // 2. Import SplashScreen
import { useEffect } from "react";

// Keep the splash screen visible while fonts are loading
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // 3. Load your Roboto fonts here, mapping them to the names you'll use in CSS
  const [fontsLoaded, error] = useFonts({
    "Roboto-Regular": require("../assets/fonts/Roboto-Regular.ttf"),
    "Roboto-Medium": require("../assets/fonts/Roboto-Medium.ttf"),
    "Roboto-Bold": require("../assets/fonts/Roboto-Bold.ttf"),
    // Add other weights you plan to use (e.g., Light, Black)
  });

  // 4. Hide the splash screen once fonts or an error are detected
  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  // 5. If fonts are not yet loaded, return null to keep the splash screen visible
  if (!fontsLoaded && !error) {
    return null;
  }

  // 6. Once loaded, render the Stack Navigator (the main application)
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="(modal)/profileModal"
          options={{ presentation: "modal" }}
        />
      </Stack>
    </AuthProvider>
  );
}
