import { useContext, useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Text,
  Pressable,
  useAnimatedValue,
  Animated,
} from "react-native";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";
import {
  XCloseIcon,
  addIcon,
  downloadIcon,
  optionDotsIcon,
  playNextIcon,
  playNowIcon,
  playingIcon,
  randomThumbnail,
} from "../../../constants/icons";
import { useHaptic } from "../../../hooks/useHaptics";
import { router } from "expo-router";
import { SongPlayerContext } from "../../../contexts/songPlayerContext";
import { playlistsContext } from "../../../contexts/playlistsContext";

export default function Song({ songData, fromPlaylistId = null }) {
  const songOptionsHapticFeedback = useHaptic("light");
  const [songPressDown, setSongPressDown] = useState(false);
  const [optionsPressDown, setOptionsPressDown] = useState(false);
  const [optionButtonPressed, setOptionsButtonsPressed] = useState(-1);
  const {
    getDuration,
    changeSongByIdx,
    isPlaying,
    songDetails,
    playSong,
    pauseSong,
    position,
    duration,
  } = useContext(SongPlayerContext);

  const getThumbnail = (thumbnailPath) => {
    return randomThumbnail(2);
  };
  function songPressHandler(redirect = true) {
    changeSongByIdx({
      id: songData.id,
      isAutoPlay: true,
      fromPlaylistId,
    });
    if (redirect) router.navigate("Song player/player");
  }

  function thumbnailPressHandler() {
    songPressHandler(!showSongOptions);
    if (songDetails.id == songData.id && showSongOptions) {
      if (isPlaying) {
        pauseSong();
      } else {
        playSong();
      }
    }
  }

  // Animation for showing and hiding options
  const [showSongOptions, setShowSongOptions] = useState(false);
  const optionsBgColor = useAnimatedValue(0);
  const optionsHeight = useAnimatedValue(45);
  const optionsPaddingTop = useAnimatedValue(0);

  function optionPressHandler(_, hapticFeedback) {
    if (!showSongOptions) {
      openOptions();
      if (hapticFeedback) {
        songOptionsHapticFeedback();
      }
    } else {
      closeOptions();
    }
  }
  function openOptions() {
    Animated.timing(optionsBgColor, {
      toValue: 100,
      useNativeDriver: false,
      duration: 150,
    }).start();
    Animated.timing(optionsHeight, {
      toValue: 110,
      useNativeDriver: false,
      duration: 150,
    }).start();
    Animated.timing(optionsPaddingTop, {
      toValue: 10,
      useNativeDriver: false,
      duration: 150,
    }).start();
    setShowSongOptions(!showSongOptions);
  }
  function closeOptions() {
    Animated.timing(optionsBgColor, {
      toValue: 0,
      useNativeDriver: false,
      duration: 100,
    }).start();
    Animated.timing(optionsHeight, {
      toValue: 45,
      useNativeDriver: false,
      duration: 100,
    }).start();
    Animated.timing(optionsPaddingTop, {
      toValue: 0,
      useNativeDriver: false,
      duration: 100,
    }).start();
    setShowSongOptions(!showSongOptions);
  }

  function playNextHandler() {
    // Add song id to queue
  }
  function downloadHandler() {}
  function addToPlaylistHandler() {}

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ scale: songPressDown ? 0.995 : 1 }] },
        showSongOptions ? songOptionStyles.container : {},
        {
          backgroundColor: optionsBgColor.interpolate({
            inputRange: [0, 100],
            outputRange: ["#fff0", ThemeColors.glass.light],
          }),
          height: optionsHeight,
          paddingTop: optionsPaddingTop,
        },
      ]}
    >
      <View style={styles.songContainer}>
        <Pressable
          onPressIn={() => setSongPressDown(1)}
          onPressOut={() => {
            setSongPressDown(0);
          }}
          onPress={thumbnailPressHandler}
          delayLongPress={400}
          onLongPress={(_) => optionPressHandler(_, true)}
          style={[
            styles.songImageContainer,
            songData.id == songDetails.id && isPlaying
              ? {
                  borderColor: ThemeColors.brand.primary,
                  borderWidth: 2,
                  opacity: 0.8,
                }
              : {},
          ]}
        >
          {/* Playlist image */}
          <Image
            style={[
              styles.songImage,
              showSongOptions ? songOptionStyles.songImage : {},
            ]}
            source={getThumbnail(songData.thumbnail)}
          />
          {/* Play song icon */}
          <Image
            source={
              isPlaying && songDetails.id == songData.id
                ? playingIcon
                : playNowIcon
            }
            style={
              showSongOptions
                ? songOptionStyles.playNowIcon
                : { display: "none" }
            }
          />
        </Pressable>
        <Pressable
          onPressIn={() => setSongPressDown(1)}
          onPressOut={() => {
            setSongPressDown(0);
          }}
          onPress={!showSongOptions ? songPressHandler : () => 0}
          delayLongPress={400}
          onLongPress={(_) => optionPressHandler(_, true)}
          style={styles.songDetails}
        >
          <Text
            style={[DefaultTextStyle(), styles.songTitle]}
            numberOfLines={1}
          >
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
          <Text
            style={[DefaultTextStyle(12), styles.songDuration]}
            numberOfLines={1}
          >
            {getDuration(songData.duration)}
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
            style={[
              styles.optionsIcon,
              { opacity: optionsPressDown ? 0.8 : 1 },
            ]}
            source={showSongOptions ? XCloseIcon : optionDotsIcon}
          />
        </Pressable>
      </View>
      <View
        style={[
          !showSongOptions ? { display: "none" } : songOptionStyles.songOptions,
        ]}
      >
        <View style={songOptionStyles.horizontalSeperator}>
          {/* Player Track
           <View
            style={[
              songOptionStyles.horizontalSeperatorTrack,
              songData.id == songDetails.id
                ? {
                    width: (position / duration) * 100 + "%",
                  }
                : {},
            ]}
          ></View> */}
        </View>
        <Pressable
          style={[
            songOptionStyles.songOptionButtons,
            songOptionStyles.playNextButton,
            optionButtonPressed == 0 ? songOptionStyles.optionBtnPressed : {},
          ]}
          onPressIn={() => setOptionsButtonsPressed(0)}
          onPressOut={() => setOptionsButtonsPressed(-1)}
          onPress={playNextHandler}
        >
          <Image source={playNextIcon} style={songOptionStyles.optionIcons} />
          <Text style={DefaultTextStyle(11)}>Play Next</Text>
        </Pressable>
        <View style={songOptionStyles.verticalSeperator}></View>
        <Pressable
          style={[
            songOptionStyles.songOptionButtons,
            songOptionStyles.downloadButton,
            optionButtonPressed == 1 ? songOptionStyles.optionBtnPressed : {},
          ]}
          onPressIn={() => setOptionsButtonsPressed(1)}
          onPressOut={() => setOptionsButtonsPressed(-1)}
          onPress={downloadHandler}
        >
          <Image source={downloadIcon} style={songOptionStyles.optionIcons} />
          <Text style={DefaultTextStyle(11)}>Download</Text>
        </Pressable>
        <View style={songOptionStyles.verticalSeperator}></View>
        <Pressable
          style={[
            songOptionStyles.songOptionButtons,
            songOptionStyles.addToPlaylistButton,
            optionButtonPressed == 2 ? songOptionStyles.optionBtnPressed : {},
          ]}
          onPressIn={() => setOptionsButtonsPressed(2)}
          onPressOut={() => setOptionsButtonsPressed(-1)}
          onPress={addToPlaylistHandler}
        >
          <Image source={addIcon} style={songOptionStyles.optionIcons} />
          <Text style={DefaultTextStyle(11)}>Add to</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 10,
    height: 45,
  },
  songContainer: {
    width: "100%",
    height: 45,
    display: "flex",
    flexDirection: "row",
    gap: 6,
  },
  songImageContainer: {
    width: 45,
    height: 45,
    borderRadius: 6,
    borderColor: ThemeColors.components.light,
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: ThemeColors.components.primary,
  },
  songImage: {
    objectFit: "contain",
    width: "100%",
    height: "100%",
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
    height: "100%",
    display: "flex",
    justifyContent: "center",
    paddingTop: 5,
  },
  songDuration: {
    textAlign: "right",
  },

  optionsContainer: {
    width: 15,
    height: "100%",
    display: "flex",
    justifyContent: "center",
  },
  optionsIcon: {
    height: 15,
    width: 10,
    objectFit: "contain",
  },
});
const songOptionStyles = StyleSheet.create({
  container: {
    gap: 10,
    borderRadius: 6,
  },
  songImage: {
    opacity: 0.5,
  },
  playNowIcon: {
    display: "block",
    width: 12,
    objectFit: "contain",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [
      {
        translateX: "-50%",
      },
      {
        translateY: "-50%",
      },
    ],
  },
  songOptions: {
    position: "relative",
    width: "100%",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
    paddingTop: 10,
    paddingBottom: 5,
    paddingHorizontal: 10,
  },
  horizontalSeperator: {
    position: "absolute",
    top: 0,
    width: "70%",
    height: 1,
    backgroundColor: ThemeColors.glass.lighter,
  },
  horizontalSeperatorTrack: {
    width: 0,
    height: "100%",
    backgroundColor: ThemeColors.brand.primary,
  },

  verticalSeperator: {
    height: "80%",
    width: 1,
    backgroundColor: ThemeColors.glass.lighter,
  },
  songOptionButtons: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignContent: "center",
    gap: 5,
  },
  optionIcons: {
    width: 15,
    height: 15,
    objectFit: "contain",
  },
  optionBtnPressed: {
    transform: [
      {
        scale: 0.98,
      },
    ],
    opacity: 0.9,
  },
});
