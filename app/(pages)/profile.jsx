import { View, Text, ImageBackground, StyleSheet } from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";
import { profileBgImg } from "../../constants/icons";

export default function Profile() {
  return (
    <ImageBackground
      source={profileBgImg}
      style={styles.pageContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.6,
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
