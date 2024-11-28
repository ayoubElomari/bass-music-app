import { StyleSheet, View, ScrollView } from "react-native";
import YTSong from "./YTSong";

export default function YTSongList({ songs }) {
  return (
    <View style={styles.SongListContainer}>
      <View style={styles.songContainer}>
        {songs.map((song, i) => (
          <YTSong key={i} songData={song} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  SongListContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  songContainer: {
    display: "flex",
    gap: 7,
  },
});
