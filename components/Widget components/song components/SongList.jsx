import { StyleSheet, View } from "react-native";
import Song from "./Song";

export default function SongList({ songs, fromPlaylistId = null }) {
  return (
    <View style={styles.SongListContainer}>
      <View style={styles.songContainer}>
        {songs.map((song, i) => (
          <Song key={i} songData={song} fromPlaylistId={fromPlaylistId} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  SongListContainer: {
    width: "100%",
    paddingHorizontal: 10,
  },
  songContainer: {
    display: "flex",
    alignItems: "center",
    gap: 7,
  },
});
