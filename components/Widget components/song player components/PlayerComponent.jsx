import { View, Text, StyleSheet } from "react-native";
import React, { useContext } from "react";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import Controls from "./controlsComponent";
import { ThemeColors } from "../../../constants/Colors";
import TimeTrack from "./timeTrack";
import { SongPlayerContext } from "../../../contexts/songPlayerContext";

export default function Player() {
  const {
    position,
    duration,
    isPlaying,
    songDetails,
    getDuration,
    updateSoundPosition,
    setPlaybackRate,
    playSong,
    pauseSong,
    playNext,
    playPrevious,
    playPauseHandler,
  } = useContext(SongPlayerContext);

  function setIsPlaying(bool) {
    if (bool) return playSong();
    pauseSong();
  }

  return (
    <View style={styles.playerContainer}>
      <View style={styles.songInfos}>
        <Text style={[DefaultTextStyle(23, "Medium")]} numberOfLines={1}>
          {songDetails ? songDetails.title : ""}
        </Text>
        <Text
          style={[DefaultTextStyle(15), styles.songArtist]}
          numberOfLines={1}
        >
          {songDetails ? songDetails.artist : ""}
        </Text>
      </View>
      <View style={styles.timeTrackContainer}>
        <View style={styles.timeDurationContainer}>
          <Text style={[DefaultTextStyle(12), styles.timePlayed]}>
            {getDuration(position)}
          </Text>
          <Text style={[DefaultTextStyle(12), styles.timePlayed]}>
            {getDuration(duration)}
          </Text>
        </View>
        <TimeTrack
          setSoundPosition={updateSoundPosition}
          setIsPlaying={setIsPlaying}
          soundPosition={position}
          soundDuration={duration ? duration : 100}
        />
      </View>
      <View style={styles.controlsContainer}>
        <Controls size={3} icon={"shuffle"} activeIcon={true} />
        <Controls
          size={2}
          icon={"playPrevious"}
          onPress={playPrevious}
          onLongPress={() => setPlaybackRate(0.75)}
          onPressOut={() => setPlaybackRate(1)}
        />
        <Controls
          size={1}
          icon={["paused", "playing"]}
          iconIdx={isPlaying ? 1 : 0}
          onPress={playPauseHandler}
        />
        <Controls
          size={2}
          icon={"playNext"}
          onPress={playNext}
          onLongPress={() => setPlaybackRate(1.5)}
          onPressOut={() => setPlaybackRate(1)}
        />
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
