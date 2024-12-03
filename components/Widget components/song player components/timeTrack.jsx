import { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  useAnimatedValue,
  Animated,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { ThemeColors } from "../../../constants/Colors";
import { useSharedValue } from "react-native-reanimated";

export default function TimeTrack() {
  const [trackWidth, setTrackWidth] = useState(0);
  const istrackPressed = useSharedValue(0);
  const trackAnimationValue = useAnimatedValue(12);
  const playedTrackWidth = useSharedValue(0);

  const panGesture = Gesture.Pan().onUpdate((e) => {
    if (istrackPressed.get()) {
      if (e.x < 0) e.x = 0;
      let newPlayedTrackWidth = (e.x / trackWidth) * 100;
      if (newPlayedTrackWidth > 100) newPlayedTrackWidth = 100;

      playedTrackWidth.value = newPlayedTrackWidth;
    }
  });

  function trackPressedHandler() {
    setTrackPressed(1);
  }
  function setTrackPressed(val) {
    if (val) {
      Animated.timing(trackAnimationValue, {
        toValue: 15,
        useNativeDriver: false,
        duration: 100,
      }).start();
    } else {
      Animated.timing(trackAnimationValue, {
        toValue: 12,
        useNativeDriver: false,
        duration: 100,
      }).start();
    }
    istrackPressed.value = val;
  }
  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          styles.timeTrack,
          {
            height: trackAnimationValue,
          },
        ]}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        onTouchStart={trackPressedHandler}
      >
        <Animated.View
          style={[
            styles.timeTrackPlayed,
            { width: playedTrackWidth.get() + "%" },
          ]}
        />
      </Animated.View>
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
