import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import { ThemeColors } from "../../../constants/Colors";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import {
  devThumbnail,
  optionDotsIcon,
  randomThumbnail,
} from "../../../constants/icons";
import { useState } from "react";

export default function YTSong({ songData }) {
  const [songPressDown, setSongPressDown] = useState(false);

  const getThumbnail = (thumbnail) => {
    return randomThumbnail(1);
  };

  function YTSongPressHandler() {
    console.log("Youtube Song Pressed!");
  }
  return (
    <View
      style={[
        styles.container,
        { transform: [{ scale: songPressDown ? 0.99 : 1 }] },
      ]}
    >
      <Pressable
        onPressIn={() => setSongPressDown(1)}
        onPressOut={() => {
          setSongPressDown(0);
        }}
        onPress={YTSongPressHandler}
        style={[styles.songThumbnailContainer]}
      >
        <Image
          style={styles.songThumbnail}
          source={getThumbnail(songData.thumbnail)}
        />
      </Pressable>
      <Pressable
        onPressIn={() => setSongPressDown(1)}
        onPressOut={() => {
          setSongPressDown(0);
        }}
        onPress={YTSongPressHandler}
        style={styles.songDetails}
      >
        <Text style={[DefaultTextStyle(), styles.songTitle]} numberOfLines={2}>
          {songData.title}
        </Text>
        <View style={styles.artistContainer}>
          <Text
            style={[DefaultTextStyle(), styles.songArtist]}
            numberOfLines={1}
          >
            {songData.artist}
          </Text>
        </View>
      </Pressable>
      <View style={styles.optionsContainer}>
        <Image style={styles.optionsIcon} source={optionDotsIcon} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 60,
    gap: 10,
  },

  songThumbnailContainer: {
    width: 100,
    height: "100%",
    overflow: "hidden",
    backgroundColor: ThemeColors.components.secondary,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: ThemeColors.components.contrasting,
  },
  songThumbnail: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  songDetails: {
    display: "flex",
    justifyContent: "center",
    height: "90%",
    flex: 1,
  },
  songTitle: {
    fontSize: 13,
    marginBottom: -2,
  },

  songArtist: {
    fontSize: 12,
    color: ThemeColors.text.third,
  },
  optionsContainer: {
    width: 15,
    height: "100%",
    display: "flex",
    justifyContent: "center",
  },
  optionsIcon: {
    height: 15,
    objectFit: "contain",
  },
});
