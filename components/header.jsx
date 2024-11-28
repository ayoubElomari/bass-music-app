import { View, Text, Image, StyleSheet } from "react-native";
import { ThemeColors } from "../constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Header() {
  return (
    <SafeAreaView style={styles.headerContainer}>
      <Image
        source={require("../assets/images/branding/Bass-Logo.png")}
        style={styles.logo}
      />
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
