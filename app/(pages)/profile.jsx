import { View, Text, ImageBackground, StyleSheet } from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";

export default function Profile() {
  return (
    <ImageBackground
      source={require("../../assets/images/page backgrounds/ProfilePage.png")}
      style={styles.pageContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.3,
        transform: [{ scale: 1.1 }],
      }}
    >
      <Text>Test</Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    backgroundColor: ThemeColors.components.primary,
    color: ThemeColors.text.primary,
    flex: 1,
    display: "flex",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
  },
});
