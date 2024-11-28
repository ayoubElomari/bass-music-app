import { Stack } from "expo-router";
import AnimatedStack from "../components/Animated navigation/animatedStack";

export default function AppLayout() {
  return (
    <AnimatedStack>
      <Stack.Screen
        name="playlist/[id]"
        options={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      />
    </AnimatedStack>
  );
}
