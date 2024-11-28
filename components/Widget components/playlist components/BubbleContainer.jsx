import { StyleSheet, View, Text, ScrollView } from "react-native";
import PlaylistBubble from "./PlaylistBubble";
import { DefaultTextStyle } from "../../../constants/TextStyle";

export default function PlaylistBubbleContainer({ playlists }) {
  return (
    <View style={styles.playlistsContainer}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        style={styles.playlists}
      >
        <View style={{ width: 10 }}></View>
        {/* Playlists */}
        {playlists.length ? (
          playlists.map((pl, i) => <PlaylistBubble key={i} playlistData={pl} />)
        ) : (
          <Text style={DefaultTextStyle()}>
            You still ain't go no playlists!
          </Text>
        )}
        <View style={{ width: 10 }}></View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  playlistsContainer: {
    width: "100%",
  },
  playlists: {
    width: "100%",
  },
});
