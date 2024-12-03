import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import React, { useRef, useState } from "react";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import Controls from "./controlsComponent";
import { ThemeColors } from "../../../constants/Colors";
import { useHaptic } from "../../../hooks/useHaptics";
import TimeTrack from "./timeTrack";

export default function Player() {
  const [songPlaying, setSongPlaying] = useState({
    title: "Bad Boy (slowed + reverb)",
    artist: "Cascada",
    duration: 175,
  });

  const [trackPressed, setTrackPressed] = useState(false);
  const timeTrackHapticFeedback = useHaptic("light");

  const [timeTrackPlayedPercentage, settimeTrackPlayedPercentage] = useState(0);

  function getDuration() {
    return "4:15";
  }
  function pressInHandler() {
    setTrackPressed(true);
    timeTrackHapticFeedback();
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
        <TimeTrack />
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

  controlsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingHorizontal: 15,
  },
});
