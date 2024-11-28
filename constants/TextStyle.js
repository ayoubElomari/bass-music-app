import { StyleSheet } from "react-native";
import { ThemeColors } from "./Colors";

export const DefaultTextStyle = (fontSize = 13, FontWeight = "Regular") => ({
  color: ThemeColors.text.primary,
  fontFamily: FontWeight,
  fontSize,
});
