import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  ScrollView,
} from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";
import { playlistsBgImg } from "../../constants/icons";
import PlaylistsWidget from "../../components/Widgets/PlaylistsWidget";
import AllSongsWidget from "../../components/Widgets/allSongsWidget";

export default function Playlists() {
  return (
    <ImageBackground
      source={playlistsBgImg}
      style={styles.pageScrollContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.6,
        transform: [{ scale: 1.2 }],
      }}
    >
      <ScrollView
        style={styles.pageScroll}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageContainer}>
          <AllSongsWidget />
          <PlaylistsWidget widgetTitle="Playlists" />
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  pageScrollContainer: {
    backgroundColor: ThemeColors.components.primary,
    flex: 1,
    display: "flex",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
    width: "100%",
    height: "100%",
  },
  pageScroll: {
    width: "100%",
    height: "100%",
  },
  pageContainer: {
    color: ThemeColors.text.primary,
    flex: 1,
    display: "flex",
    alignItems: "center",
    paddingVertical: 10,
    paddingBottom: 180,
  },
});
