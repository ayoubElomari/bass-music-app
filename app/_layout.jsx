import { Stack } from "expo-router";
import AnimatedStack from "../components/Animated navigation/animatedStack";
import { SongPlayerContextProvider } from "../contexts/songPlayerContext";
import { AllSongsContextProvider } from "../contexts/allSongsContext";
import PlaylistsContextProvider from "../contexts/playlistsContext";

export default function AppLayout() {
  return (
    <AllSongsContextProvider>
      <PlaylistsContextProvider>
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
      </PlaylistsContextProvider>
    </AllSongsContextProvider>
  );
}
