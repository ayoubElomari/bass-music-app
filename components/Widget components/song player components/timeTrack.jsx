import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { ThemeColors } from "../../../constants/Colors";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useHaptic } from "../../../hooks/useHaptics";

export default function TimeTrack({
  soundPosition,
  setSoundPosition,
  soundDuration,
  setIsPlaying,
}) {
  const trackPressHapticFeedback = useHaptic("light");
  const [trackWidth, setTrackWidth] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const playedTrackWidth = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (isPressed) {
        if (e.x < 0) e.x = 0;
        let newPlayedTrackWidth = (e.x / trackWidth) * 100;
        if (newPlayedTrackWidth > 100) newPlayedTrackWidth = 100;

        playedTrackWidth.value = newPlayedTrackWidth;
      }
    })
    .runOnJS(true)
    .onEnd(() => {
      setIsPressed(false);

      // Updating the sound position
      const newSoundPos = Math.round(
        (playedTrackWidth.value * soundDuration) / 100
      );
      setSoundPosition(newSoundPos);
      setIsPlaying(true);
    });

  const animatedPlayedTrackWidth = useAnimatedStyle(() => ({
    width: playedTrackWidth.value + "%",
  }));

  useEffect(() => {
    playedTrackWidth.value = (soundPosition / soundDuration) * 100;
  }, [soundPosition]);

  function trackLongPressHandler() {
    trackPressHapticFeedback();
    setIsPressed(true);
    setIsPlaying(false);
  }
  return (
    <GestureDetector gesture={panGesture}>
      <Pressable
        style={[
          styles.timeTrack,
          {
            height: isPressed ? 15 : 12,
          },
        ]}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        onLongPress={trackLongPressHandler}
        delayLongPress={100}
        onTouchEnd={() => setIsPressed(false)}
      >
        <Animated.View
          style={[styles.timeTrackPlayed, animatedPlayedTrackWidth]}
        />
      </Pressable>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  timeTrack: {
    width: "100%",
    borderRadius: 5,
    overflow: "hidden",
    backgroundColor: ThemeColors.glass.primary,
  },
  timeTrackPlayed: {
    height: "100%",
    borderColor: ThemeColors.components.light,
    backgroundColor: ThemeColors.brand.primary,
    borderRightWidth: 2,
    borderRadius: 5,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
});
