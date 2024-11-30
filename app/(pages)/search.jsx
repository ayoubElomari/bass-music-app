import {
  View,
  TextInput,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";
import { searchBgImg } from "../../constants/icons";
import SearchWidget from "../../components/Widgets/searchWidget";
import PlaylistsWidget from "../../components/Widgets/PlaylistsWidget";
import SongListWidget from "../../components/Widgets/SongListWidget";
import YTSongListWidget from "../../components/Widgets/YTSongListWidget";

export default function Home() {
  return (
    <ImageBackground
      source={searchBgImg}
      style={styles.pageScrollContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.6,
        transform: [{ scale: 1.1 }],
      }}
    >
      <ScrollView
        style={styles.pageScroll}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageContainer}>
          {/* Search */}
          <SearchWidget />

          {/* Playlist Bubbles */}
          <PlaylistsWidget widgetTitle="My Playlists" bubble={true} />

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
    height: Dimensions.get("window").height,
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
    paddingBottom: 180,
    gap: 10,
  },
});
