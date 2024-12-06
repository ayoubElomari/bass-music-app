import { StyleSheet, View, ScrollView } from "react-native";
import Song from "./Song";

export default function SongList({ songs }) {
  return (
    <View style={styles.SongListContainer}>
      <View style={styles.songContainer}>
        {songs.map((song) => (
          <Song key={song.id} songData={song} />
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
