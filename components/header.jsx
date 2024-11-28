import { Image, StyleSheet } from "react-native";
import { ThemeColors } from "../constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { appLogo } from "../constants/icons";

export default function Header({ style = {} }) {
  return (
    <SafeAreaView style={[styles.headerContainer, style]}>
      <Image source={appLogo} style={styles.logo} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: ThemeColors.components.primary,
    width: "100%",
    height: 80,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "none",
  },
  logo: {
    width: 110,
    objectFit: "contain",
  },
});
