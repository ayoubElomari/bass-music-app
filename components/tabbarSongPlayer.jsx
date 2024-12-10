import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { DefaultTextStyle } from "../constants/TextStyle";
import { ThemeColors } from "../constants/Colors";
import {
  playNextIcon,
  playNowIcon,
  randomThumbnail,
  tabbarPlayerIcons,
} from "../constants/icons";
import { useContext, useState } from "react";
import { SongPlayerContext } from "../contexts/songPlayerContext";
import { router } from "expo-router";

export default function TabbarSongPlayer() {
  const { isPlaying, togglePlay, playNext, songDetails, position, duration } =
    useContext(SongPlayerContext);

  const [isThumbnailPressed, setIsThumbnailPressed] = useState(false);
  const [IsSongInfoPressed, setIsSongInfoPressed] = useState(false);

  function getSongThumbnail() {
    return randomThumbnail(2);
  }
  function playPressedHandler() {
    togglePlay();
  }
  function nextPressedHandler() {
    playNext();
  }

  function playerPressedHandler() {
    router.navigate("Song player/player");
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.songThumbnailContainer,
          {
            transform: [{ scale: isThumbnailPressed ? 0.98 : 1 }],
          },
        ]}
        onPressIn={() => setIsThumbnailPressed(true)}
        onPressOut={() => setIsThumbnailPressed(false)}
        onPress={playerPressedHandler}
      >
        <Image source={getSongThumbnail()} style={styles.songThumbnail} />
      </Pressable>
      <Pressable
        style={[
          styles.songInfos,
          {
            transform: [{ scale: IsSongInfoPressed ? 0.99 : 1 }],
          },
        ]}
        onPressIn={() => setIsSongInfoPressed(true)}
        onPressOut={() => setIsSongInfoPressed(false)}
        onPress={playerPressedHandler}
      >
        <Text style={[DefaultTextStyle(), styles.songTitle]} numberOfLines={1}>
          {songDetails.title}
        </Text>
        <Text
          style={[DefaultTextStyle(11), styles.songSubinfo]}
          numberOfLines={1}
        >
          {songDetails.artist}
        </Text>
      </Pressable>
      <View style={styles.controlsContainer}>
        <Pressable
          style={[styles.songPlayerButton, styles.playSongButton]}
          onPress={playPressedHandler}
        >
          <Image
            style={[styles.songPlayerIcon, styles.playIcon]}
            source={tabbarPlayerIcons[isPlaying ? "playing" : "paused"]}
          />
        </Pressable>
        <Pressable
          style={[styles.songPlayerButton, styles.playNextButton]}
          onPress={nextPressedHandler}
        >
          <Image
            style={[styles.songPlayerIcon, styles.playNextIcon]}
            source={tabbarPlayerIcons.playNext}
          />
        </Pressable>
      </View>
      <View style={styles.playerTrackContainer}>
        <View
          style={[
            styles.playerTrack,
            {
              width: (position / duration) * 100 + "%",
            },
          ]}
        ></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    width: "100%",
    height: 65,
    backgroundColor: ThemeColors.glass.primary,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 17,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    gap: 6,
  },
  songThumbnailContainer: {
    width: 45,
    height: 45,
    borderRadius: 6,
    borderColor: ThemeColors.components.light,
    borderWidth: 0.8,
    overflow: "hidden",
    backgroundColor: ThemeColors.components.primary,
  },
  songThumbnail: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },

  songInfos: {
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

  controlsContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: "100%",
  },
  songPlayerButton: {
    height: "70%",
    width: 18,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  songPlayerIcon: {
    height: 20,
    width: 13,
    objectFit: "contain",
  },

  playerTrackContainer: {
    position: "absolute",
    bottom: 0,
    width: "90%",
    height: 0.8,
    backgroundColor: ThemeColors.components.light,
    borderRadius: 1,
    overflow: "hidden",
  },
  playerTrack: {
    height: "100%",
    width: 0,
    backgroundColor: ThemeColors.brand.primary,
  },
});
