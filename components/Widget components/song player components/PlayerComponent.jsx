import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import Controls from "./controlsComponent";
import { ThemeColors } from "../../../constants/Colors";

export default function Player() {
  const [songPlaying, setSongPlaying] = useState({
    title: "Bad Boy (slowed + reverb)",
    artist: "Cascada",
    duration: 175,
  });

  const [trackPressed, setTrackPressed] = useState(false);

  function getDuration() {
    return "4:15";
  }
  return (
    <View style={styles.playerContainer}>
      <View style={styles.songInfos}>
        <Text style={[DefaultTextStyle(23, "Medium")]} numberOfLines={1}>
          {songPlaying.title}
        </Text>
        <Text
          style={[DefaultTextStyle(15), styles.songArtist]}
          numberOfLines={1}
        >
          {songPlaying.artist}
        </Text>
      </View>
      <View style={styles.timeTrackContainer}>
        <View style={styles.timeDurationContainer}>
          <Text style={[DefaultTextStyle(12), styles.timePlayed]}>0:15</Text>
          <Text style={[DefaultTextStyle(12), styles.timePlayed]}>
            {getDuration(songPlaying.duration)}
          </Text>
        </View>
        <Pressable
          style={[styles.timeTrack, { height: trackPressed ? 15 : 12 }]}
          onPressIn={() => setTrackPressed(true)}
          onPressOut={() => setTrackPressed(false)}
        >
          <View style={styles.timeTrackPlayed}></View>
        </Pressable>
      </View>
      <View style={styles.controlsContainer}>
        <Controls size={3} icon={"shuffle"} activeIcon={true} />
        <Controls size={2} icon={"playPrevious"} />
        <Controls size={1} icon={["paused", "playing"]} />
        <Controls size={2} icon={"playNext"} />
        <Controls size={3} icon={"cast"} activeIcon={true} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  playerContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  songInfos: {
    display: "flex",
  },
  songArtist: {
    color: ThemeColors.brand.primary,
    marginTop: -8,
  },
  timeTrackContainer: {
    width: "100%",
    display: "flex",
  },
  timeDurationContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingRight: 1,
  },
  timeTrack: {
    width: "100%",
    backgroundColor: ThemeColors.glass.primary,
    borderRadius: 5,
    overflow: "hidden",
  },
  timeTrackPlayed: {
    width: "50%",
    height: "100%",
    borderColor: ThemeColors.components.light,
    backgroundColor: ThemeColors.brand.primary,
    borderRightWidth: 2,
    borderRadius: 5,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },

  controlsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingHorizontal: 15,
  },
});
