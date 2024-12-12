import React, { useState } from "react";
import { StyleSheet, View, Image, Text, Pressable } from "react-native";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";
import { devThumbnail, randomThumbnail } from "../../../constants/icons";
import { router } from "expo-router";

export default function PlaylistBubble({ playlistData }) {
  const [pressDown, setPressDown] = useState(false);

  function pressHandler() {
    router.navigate("playlist/" + playlistData.id);
  }

  function getThumbnail() {
    return randomThumbnail();
  }
  return (
    <Pressable
      style={styles.playlistContainer}
      onPressIn={() => setPressDown(1)}
      onPressOut={() => setPressDown(0)}
      onPress={pressHandler}
    >
      <View
        style={[
          styles.playlistImageContainer,
          { transform: [{ scale: pressDown ? 0.98 : 1 }] },
        ]}
      >
        {/* Playlist image */}
        <Image style={styles.playlistImage} source={getThumbnail()} />
      </View>
      <Text style={DefaultTextStyle()} numberOfLines={1}>
        {playlistData.name}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  playlistContainer: {
    width: 90,
    height: "100%",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  playlistImageContainer: {
    width: 75,
    height: 75,
    borderRadius: 50,
    backgroundColor: ThemeColors.components.secondary,
    overflow: "hidden",
    borderColor: "white",
    borderWidth: 0.5,
  },
  playlistImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0.7,
  },
});
