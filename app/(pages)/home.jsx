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
import { homeBgImg } from "../../constants/icons";

export default function Home() {
  return (
    <ImageBackground
      source={homeBgImg}
      style={styles.pageScrollContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.6,
        transform: [{ scale: 1.05 }],
      }}
    >
      <ScrollView
        style={styles.pageScroll}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <View
          source={require("../../assets/images/page backgrounds/HomePage.png")}
          style={styles.pageContainer}
        >
          {/* Playlist Bubbles */}
          <MyPlaylistsWidget widgetTitle="My Playlists" />

          {/* Most Listened to */}
          <SongListWidget widgetTitle="Most listened to" />

          {/* Recommendations */}
          <YTSongListWidget widgetTitle="Recommended" />
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  pageScrollContainer: {
    width: "100%",
    height: "100%",
    backgroundColor: ThemeColors.components.primary,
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
    paddingBottom: 90,
    gap: 10,
  },
});
