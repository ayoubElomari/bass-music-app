import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import Controls from "./controlsComponent";
import { ThemeColors } from "../../../constants/Colors";
import TimeTrack from "./timeTrack";
import { Audio } from "expo-av";

const songPlaying = [
  {
    title: "Bad Boy (slowed + reverb)",
    artist: "Cascada",
    audioSource: require("../../../Test Server/Ananymous.mp3"),
  },
  {
    title: "【Ado】新時代 (ウタ from ONE PIECE FILM RED)",
    artist: "Ado",
    audioSource: require("../../../Test Server/Anany 2.mp3"),
  },
  {
    title: "【LIVE映像】unravel  日本武道館 2023.8.30【Ado】",
    artist: "Ado",
    audioSource: require("../../../Test Server/Ananym 3.mp3"),
  },
];
export default function Player() {
  const [songIdx, setSongIdx] = useState(0);
  const [songDetails, setSongDetails] = useState();

  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState();
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  function getDuration(millis) {
    let minutes = Math.floor(millis / 1000 / 60);
    let seconds = Math.floor(millis / 1000 - minutes * 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  /* Setting up audio: Start */
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    });
  }, []);
  useEffect(() => {
    const loadSound = async () => {
      setSongDetails(songPlaying[songIdx]);
      setIsPlaying(false);
      try {
        const { sound } = await Audio.Sound.createAsync(
          songPlaying[songIdx].audioSource
        );
        setSound(sound);

        await sound.getStatusAsync();
        setIsPlaying(true);
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis);
            if (status.didJustFinish) {
              changeSongByIdx(songIdx + 1);
            }
          }
        });
      } catch (err) {
        console.log(err, "the err - bad url e.g.");
      }
    };
    loadSound();
  }, [songIdx]);
  async function playButtonPressHandler() {
    if (sound) {
      setIsPlaying(!isPlaying);
    }
  }
  useEffect(() => {
    const fn = async () => {
      if (isPlaying) {
        await sound.playAsync();
      } else {
        await sound.pauseAsync();
      }
    };
    fn();
  }, [isPlaying]);

  // Unload the song on clean up
  useEffect(() => {
    return sound
      ? () => {
          console.log("Unloading Sound");
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  function updateSoundPosition(newPosition) {
    sound.setPositionAsync(newPosition);
  }
  function changeSongByIdx(idx) {
    setSongIdx(idx % songPlaying.length);
  }
  function setPlaybackRate(rate) {
    sound.setRateAsync(rate);
  }

  /* Setting up audio: END */

  /* List to export for global use: 
      - updateSoundPosition()
      - setPlaybackRate()
      - Variables: position, duration, isPlaying
      - setIsPlaying()
      - songIdx - setSongIdx()
  */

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
          soundPosition={sound ? position : 0}
          soundDuration={sound ? duration : 100}
        />
      </View>
      <View style={styles.controlsContainer}>
        <Controls size={3} icon={"shuffle"} activeIcon={true} />
        <Controls
          size={2}
          icon={"playPrevious"}
          onPress={() => changeSongByIdx(songIdx - 1)}
          onLongPress={() => setPlaybackRate(0.75)}
          onPressOut={() => setPlaybackRate(1)}
        />
        <Controls
          size={1}
          icon={["paused", "playing"]}
          iconIdx={isPlaying ? 1 : 0}
          onPress={playButtonPressHandler}
        />
        <Controls
          size={2}
          icon={"playNext"}
          onPress={() => changeSongByIdx(songIdx + 1)}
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
