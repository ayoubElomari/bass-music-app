import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import React, { useState } from "react";
import { DefaultTextStyle } from "../constants/TextStyle";
import { cloudIcons } from "../constants/icons";
import { ThemeColors } from "../constants/Colors";

export default function DownloadCloud() {
  const [isCloudPressed, setIsCloudPressed] = useState(false);
  const [cloudState, setCloudState] = useState(0);

  return (
    <Pressable
      style={styles.downloadCloudContainer}
      onPressIn={() => setIsCloudPressed(true)}
      onPressOut={() => setIsCloudPressed(false)}
    >
      <View style={styles.cloudContainer}>
        <Image
          source={
            cloudIcons[
              cloudState == 0
                ? "neutral"
                : cloudState == 1
                ? "downloading"
                : "failed"
            ]
          }
          style={[
            styles.cloudIcon,
            {
              transform: [{ scale: isCloudPressed ? 0.95 : 1 }],
            },
          ]}
        />
        <View
          style={[
            styles.downloadTrackContainer,
            cloudState != 1 ? { display: "none" } : {},
          ]}
        >
          <View style={styles.downloadTrack}></View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  downloadCloudContainer: {
    position: "absolute",
    right: 20,
  },
  cloudContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 1,
    height: "100%",
    position: "relative",
  },
  cloudIcon: {
    width: 21,
    height: 21,
    objectFit: "contain",
  },
  downloadTrackContainer: {
    width: "120%",
    height: 2,
    backgroundColor: ThemeColors.components.light,
    position: "absolute",
    bottom: -3,
  },
  downloadTrack: {
    width: "50%",
    height: "100%",
    backgroundColor: ThemeColors.brand.primary,
  },
});
