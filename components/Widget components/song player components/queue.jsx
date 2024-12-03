import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
} from "react-native";
import React, { useState } from "react";
import SongList from "../song components/SongList";
import { ThemeColors } from "../../../constants/Colors";
import { arrowUpIcon } from "../../../constants/icons";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const windowHeight = Dimensions.get("window").height;

export default function Queue() {
  const [isHeaderPressed, setIsHeaderPressed] = useState(false);
  const [previousHeight, setPreviousHeight] = useState(8);
  const queueHeight = useSharedValue(8);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (isHeaderPressed) {
        let gestureX = e.absoluteY;
        let absolutQueueHeight = 100 - (gestureX / windowHeight) * 100;

        if (absolutQueueHeight < 8) absolutQueueHeight = 8;
        if (absolutQueueHeight > 50) absolutQueueHeight = 50;

        queueHeight.value = absolutQueueHeight;
        console.log(queueHeight.value + "% - ", previousHeight);
      }
    })
    .runOnJS(true)
    .onEnd(() => {
      let finalHeight = 8;
      if (previousHeight == 8) {
        if (queueHeight.value >= 10) {
          finalHeight = 50;
        } else {
          finalHeight = 8;
        }
      } else {
        if (queueHeight.value >= 40) {
          finalHeight = 50;
        } else {
          finalHeight = 8;
        }
      }
      queueHeight.value = finalHeight;
      setIsHeaderPressed(false);
      setPreviousHeight(finalHeight);
    });

  function pressHandler() {
    if (queueHeight.value == 50) {
      queueHeight.value = 8;
      setPreviousHeight(8);
    } else {
      queueHeight.value = 50;
      setPreviousHeight(50);
    }
    setIsHeaderPressed(false);
  }
  const animatedStyle = useAnimatedStyle(() => ({
    height: queueHeight.value + "%",
  }));
  return (
    <Animated.View style={[styles.queueContainer, animatedStyle]}>
      <GestureDetector gesture={panGesture}>
        <Pressable
          style={[
            styles.queueHeader,
            {
              transform: [{ scale: isHeaderPressed ? 0.98 : 1 }],
            },
          ]}
          onPressIn={() => setIsHeaderPressed(true)}
          onPress={pressHandler}
        >
          <View
            style={[
              styles.queueIcon,
              {
                backgroundColor: isHeaderPressed
                  ? ThemeColors.brand.primary
                  : ThemeColors.components.light,
              },
            ]}
          ></View>
          <Text style={DefaultTextStyle(14, "Medium")}>Queue</Text>
        </Pressable>
      </GestureDetector>
      <ScrollView style={styles.queueBody}>
        <SongList
          songs={[
            {
              title: "CLOUDS AS WITNESSES",
              artist: "$UICIDEBOY$",
              duration: 180,
              thumbnail: "",
            },
            {
              title: "Starstrukk",
              artist: "3OH!3 • Katy Perry",
              duration: 180,
              thumbnail: "",
            },
            {
              title: "Angels In Tibet (Audio)",
              artist: "Amaarae",
              duration: 180,
              thumbnail: "",
            },
          ]}
        />
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  queueContainer: {
    bottom: 0,
    backgroundColor: ThemeColors.glass.primary,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  queueHeader: {
    width: 50,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 15,
    gap: 3,
    height: (Dimensions.get("screen").height * 8) / 100,
  },
  queueIcon: {
    height: 5,
    width: 50,
    borderRadius: 20,
  },
  queueBody: {
    width: "100%",
  },
});
