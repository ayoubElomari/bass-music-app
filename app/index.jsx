import {
  useFonts,
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { Redirect } from "expo-router";
import { View } from "react-native";

export default function App() {
  const [loadedFonts] = useFonts({
    Light: Poppins_300Light,
    Regular: Poppins_400Regular,
    Medium: Poppins_500Medium,
    bold: Poppins_700Bold,
  });

  if (!loadedFonts) {
    return null;
  }

  return (
    <View>
      <Redirect href="playlists" />
      {/* <Link href="(pages)/home" replace>
        <Text>Go to Home Page!</Text>
      </Link> */}
    </View>
  );
}
