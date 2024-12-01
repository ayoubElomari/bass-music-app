import { useState } from "react";
import GlassWidgetContainer from "../Widget components/GlassWidget";
import PlaylistBubbleContainer from "../Widget components/playlist components/BubbleContainer";
import InlinePlaylistContainer from "../Widget components/playlist components/InlineContainer";

export default function AllSongsWidget() {
  return (
    <GlassWidgetContainer
      style={{ backgroundColor: "#0000", width: "100%", paddingBottom: 15 }}
    >
      <InlinePlaylistContainer
        playlists={[{ name: "All Songs", numberOfSongs: 10000000000000 }]}
        addPlaylistButton={false}
      />
    </GlassWidgetContainer>
  );
}
