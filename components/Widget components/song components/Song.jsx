import { useState } from "react";
import { StyleSheet, View, Image, Text, Pressable } from "react-native";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";
import { optionDotsIcon } from "../../../constants/icons";
import SongOptions from "../../modals/components/SongOptions";

export default function Song({ songData }) {
  const [songPressDown, setSongPressDown] = useState(false);
  const [optionsPressDown, setOptionsPressDown] = useState(false);
  const [showSongOptions, setShowSongOptions] = useState(false);

  const durationToString = (seconds) => {
    return "3:45";
  };
  const getThumbnail = (thumbnailPath) => {
    return require("../../../assets/images/Dev/Test-thumbnail.png");
  };

  function songPressHandler() {
    console.log("Song Pressed!");
  }
  function optionPressHandler() {
    setShowSongOptions(true);
  }

  return (
    <View
      style={[
        styles.songContainer,
        { transform: [{ scale: songPressDown ? 0.99 : 1 }] },
      ]}
    >
      <Pressable
        onPressIn={() => setSongPressDown(1)}
        onPressOut={() => {
          setSongPressDown(0);
        }}
        onPress={songPressHandler}
        style={styles.songImageContainer}
      >
        {/* Playlist image */}
        <Image
          style={styles.songImage}
          source={getThumbnail(songData.thumbnail)}
        />
      </Pressable>
      <Pressable
        onPressIn={() => setSongPressDown(1)}
        onPressOut={() => {
          setSongPressDown(0);
        }}
        onPress={songPressHandler}
        style={styles.songDetails}
      >
        <Text style={[DefaultTextStyle(), styles.songTitle]} numberOfLines={1}>
          {songData.title}
        </Text>
        <Text
          style={[DefaultTextStyle(11), styles.songSubinfo]}
          numberOfLines={1}
        >
          {songData.artist}
        </Text>
      </Pressable>
      <View style={styles.songDurationContainer}>
        <Text style={[DefaultTextStyle(12), styles.songDuration]}>
          {durationToString(songData.duration)}
        </Text>
      </View>
      <Pressable
        onPressIn={() => setOptionsPressDown(1)}
        onPressOut={() => {
          setOptionsPressDown(0);
        }}
        onPress={optionPressHandler}
        style={styles.optionsContainer}
      >
        <Image
          style={[styles.optionsIcon, { opacity: optionsPressDown ? 0.8 : 1 }]}
          source={optionDotsIcon}
        />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  songContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    height: 45,
    gap: 6,
  },
  songImageContainer: {
    width: 45,
    height: 45,
    borderRadius: 6,
    borderColor: "white",
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: ThemeColors.components.primary,
  },
  songImage: {
    objectFit: "cover",
    width: "100%",
    height: "100%",
    opacity: 0.9,
  },

  songDetails: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  songTitle: {
    marginTop: 3,
    marginBottom: -3,
  },
  songSubinfo: {
    color: ThemeColors.text.secondary,
  },

  songDurationContainer: {
    width: 30,
    height: "100%",
    display: "flex",
    justifyContent: "center",
    paddingTop: 5,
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
