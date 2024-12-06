import { Stack } from "expo-router";
import AnimatedStack from "../components/Animated navigation/animatedStack";
import { SongPlayerContextProvider } from "../contexts/songPlayerContext";

export default function AppLayout() {
  return (
    <SongPlayerContextProvider>
      <AnimatedStack>
        <Stack.Screen
          name="playlist/[id]"
          options={{
            headerShown: false,
            animation: "slide_from_right",
          }}
        />
        <Stack.Screen
          name="Song player/player"
          options={{
            headerShown: false,
            animation: "slide_from_left",
          }}
        />
      </AnimatedStack>
    </SongPlayerContextProvider>
  );
}
