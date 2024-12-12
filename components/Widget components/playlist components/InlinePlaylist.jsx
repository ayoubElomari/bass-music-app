import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image, Text, Pressable } from "react-native";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";
import {
  devThumbnail,
  goToIcon,
  randomThumbnail,
} from "../../../constants/icons";
import { router } from "expo-router";

export default function InlinePlaylist({ playlistData }) {
  const [pressDown, setPressDown] = useState(false);
  const [goToIconPressed, setGoToIconPressed] = useState(false);
  const [playlistThumbnails, setPlaylistThumbnails] = useState([]);

  function pressHandler() {
    router.navigate("playlist/" + playlistData.id);
  }

  function setupThumbnails() {
    return setPlaylistThumbnails([randomThumbnail(4), randomThumbnail(5)]);
  }
  useEffect(setupThumbnails, []);
  return (
    <Pressable
      style={[
        styles.playlistContainer,
        { transform: [{ scale: pressDown ? 0.995 : 1 }] },
        { backgroundColor: pressDown ? ThemeColors.glass.light : "#0000" },
      ]}
      onPressIn={() => setPressDown(1)}
      onPressOut={() => setPressDown(0)}
      onPress={pressHandler}
    >
      <View style={styles.playlistThumbnailContainer}>
        <Image
          source={playlistThumbnails[0]}
          style={styles.playlistThumbnail}
        />
        <Image
          source={playlistThumbnails[1]}
          style={[styles.playlistThumbnail, styles.playlistThumbnailBack]}
        />
      </View>
      <View style={styles.playlistInfosContainer}>
        <Text
          style={[DefaultTextStyle(12), styles.playlistName]}
          numberOfLines={1}
        >
          {playlistData.name}
        </Text>
        <Text
          style={[DefaultTextStyle(10), styles.playlistSubInfo]}
          numberOfLines={1}
        >
          {playlistData.songs.length} song
          {playlistData.songs.length != 1 ? "s" : ""}
        </Text>
      </View>
      <Pressable
        style={styles.goToIconContainer}
        onPressIn={() => setGoToIconPressed(1)}
        onPressOut={() => setGoToIconPressed(0)}
        onPress={pressHandler}
      >
        <Image
          source={goToIcon}
          style={[styles.goToIcon, { opacity: goToIconPressed ? 0.9 : 1 }]}
        />
      </Pressable>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  playlistContainer: {
    width: "100%",
    height: 48,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
  },
  playlistThumbnailContainer: {
    width: 40,
    height: 40,
    position: "relative",
  },
  playlistThumbnail: {
    width: "100%",
    height: "100%",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: ThemeColors.components.light,
  },
  playlistThumbnailBack: {
    borderColor: ThemeColors.glass.white,
    position: "absolute",
    top: 0,
    left: 0,
    transform: [{ translateX: "7%" }, { translateY: "-7%" }],
    zIndex: -1,
  },

  playlistInfosContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    gap: 3,
  },
  playlistSubInfo: {
    color: ThemeColors.brand.primary,
    marginTop: -8,
  },
  goToIconContainer: {
    width: 7,
  },
  goToIcon: {
    width: "100%",
    objectFit: "contain",
  },
});
