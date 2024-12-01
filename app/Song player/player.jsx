import { View, Text, StyleSheet, ImageBackground } from "react-native";
import React from "react";
import Header from "../../components/header";
import { ThemeColors } from "../../constants/Colors";
import { DefaultTextStyle } from "../../constants/TextStyle";
import { randomThumbnail } from "../../constants/icons";
import { LinearGradient } from "expo-linear-gradient";
import Player from "../../components/Widget components/song player components/PlayerComponent";

export default function SongPlayer() {
  function getThumbnail() {
    return randomThumbnail(1);
  }

  return (
    <View style={styles.songPlayerContainer}>
      <Header
        style={{ backgroundColor: "#0000", position: "absolute", zIndex: 1 }}
      />
      <ImageBackground
        source={getThumbnail()}
        style={styles.thumbnailPlayerContainer}
      >
        <LinearGradient
          colors={[
            ThemeColors.glass.primary,
            "#0000",
            ThemeColors.glass.primary,
            ThemeColors.glass.primary,
          ]}
          style={styles.thumbnailGradient}
        />
        <View style={styles.playerContainer}>
          <Player />
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  songPlayerContainer: {
    backgroundColor: ThemeColors.components.primary,
    width: "100%",
    height: "100%",
  },
  thumbnailPlayerContainer: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "relative",
    backgroundPosition: "center",
  },
  thumbnailGradient: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    opacity: 0.8,
  },
  playerContainer: {
    width: "100%",
    height: "30%",
    position: "absolute",
    bottom: 0,
  },
});
