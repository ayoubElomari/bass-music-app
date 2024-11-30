import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import InlinePlaylist from "./InlinePlaylist";
import { ThemeColors } from "../../../constants/Colors";
import { addIcon } from "../../../constants/icons";
import { useState } from "react";

export default function InlinePlaylistContainer({
  playlists,
  addPlaylistButton = true,
}) {
  const [createPlaylistPressed, setCreatePlaylistPressed] = useState(false);

  function createPlaylistHandler() {}

  return (
    <View style={styles.playlistsContainer}>
      {playlists.length ? (
        playlists.map((pl, i) => <InlinePlaylist key={i} playlistData={pl} />)
      ) : (
        <Text style={DefaultTextStyle()}>You still ain't go no playlists!</Text>
      )}
      <Pressable
        style={[
          styles.createPlaylistButton,
          !addPlaylistButton ? { display: "none" } : {},
          createPlaylistPressed
            ? { backgroundColor: ThemeColors.glass.light2 }
            : {},
        ]}
        onPressIn={() => setCreatePlaylistPressed(true)}
        onPressOut={() => setCreatePlaylistPressed(false)}
        onPress={createPlaylistHandler}
      >
        <Image source={addIcon} style={styles.addIcon} />
        <Text style={[DefaultTextStyle(11), styles.createPlaylistText]}>
          Create a playlist
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  playlistsContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  createPlaylistButton: {
    marginTop: 5,
    width: "90%",
    height: 40,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    backgroundColor: ThemeColors.glass.light,
    borderColor: ThemeColors.components.light,
    borderWidth: 0.7,
    borderRadius: 6,
  },
  addIcon: {
    width: 12,
    objectFit: "contain",
  },
  createPlaylistText: {
    marginTop: 2,
  },
});
