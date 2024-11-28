import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  ScrollView,
} from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";
import MyPlaylistsWidget from "../../components/Widgets/MyPlaylistsWidget";
import SongListWidget from "../../components/Widgets/SongListWidget";
import YTSongListWidget from "../../components/Widgets/YTSongListWidget";

export default function Home() {
  return (
    <ScrollView
      style={styles.pageScroll}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
    >
      <ImageBackground
        source={require("../../assets/images/page backgrounds/HomePage.png")}
        style={styles.pageContainer}
        imageStyle={{
          resizeMode: "contain",
          opacity: 0.3,
          transform: [{ scale: 1.05 }],
        }}
      >
        {/* Playlist Bubbles */}
        <MyPlaylistsWidget widgetTitle="My Playlists" />

        {/* Most Listened to */}
        <SongListWidget widgetTitle="Most listened to" />

        {/* Recommendations */}
        <YTSongListWidget widgetTitle="Recommended" />
      </ImageBackground>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pageScroll: {
    backgroundColor: ThemeColors.components.primary,
  },
  pageContainer: {
    color: ThemeColors.text.primary,
    flex: 1,
    display: "flex",
    alignItems: "center",
    paddingVertical: 10,
    paddingBottom: 90,
    gap: 10,
  },
});
