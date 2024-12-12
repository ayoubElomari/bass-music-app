import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
  useAnimatedValue,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import SongList from "../song components/SongList";
import { ThemeColors } from "../../../constants/Colors";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { allSongsContext } from "../../../contexts/allSongsContext";
import { playlistsContext } from "../../../contexts/playlistsContext";

const windowHeight = Dimensions.get("window").height;

export default function Queue() {
  const [isHeaderPressed, setIsHeaderPressed] = useState(false);
  const [isQueueClosed, setIsQueueClosed] = useState(true);
  const queueHeight = useAnimatedValue(0);

  function headerPressHandler() {
    const animationDuration = 100;

    if (isQueueClosed) {
      Animated.timing(queueHeight, {
        toValue: 100,
        duration: animationDuration,
        useNativeDriver: false,
      }).start();
      setIsQueueClosed(false);

      return 0;
    }
    Animated.timing(queueHeight, {
      toValue: 0,
      duration: animationDuration,
      useNativeDriver: false,
    }).start();
    setIsQueueClosed(true);
  }

  // Queue Content
  const { getSongsByIdList } = useContext(allSongsContext);
  const { queue } = useContext(playlistsContext);
  const [queueSongs, setQueueSongs] = useState([]);
  useEffect(() => {
    setQueueSongs(getSongsByIdList(queue));
  }, []);

  return (
    <Animated.View
      style={[
        styles.queueContainer,
        {
          height: queueHeight.interpolate({
            inputRange: [0, 100],
            outputRange: ["8%", "50%"],
          }),
        },
      ]}
    >
      <Pressable
        style={[
          styles.queueHeader,
          {
            transform: [{ scale: isHeaderPressed ? 0.98 : 1 }],
          },
        ]}
        onPressIn={() => setIsHeaderPressed(true)}
        onPressOut={() => setIsHeaderPressed(false)}
        onPress={headerPressHandler}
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
      <ScrollView style={styles.queueBody}>
        <SongList songs={queueSongs} fromPlaylistId={-1} />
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
    height: (windowHeight * 8) / 100,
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
