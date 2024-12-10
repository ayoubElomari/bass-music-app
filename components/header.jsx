import { Image, StyleSheet } from "react-native";
import { ThemeColors } from "../constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { appLogo } from "../constants/icons";
import DownloadCloud from "./downloadCloud";

export default function Header({ style = {}, showDownloadCloud = true }) {
  return (
    <SafeAreaView style={[styles.headerContainer, style]}>
      <Image source={appLogo} style={styles.logo} />
      {showDownloadCloud ? <DownloadCloud /> : ""}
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
    position: "relative",
  },
  logo: {
    width: 110,
    objectFit: "contain",
  },
});
