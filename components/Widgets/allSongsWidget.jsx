import { useContext, useState } from "react";
import GlassWidgetContainer from "../Widget components/GlassWidget";
import PlaylistBubbleContainer from "../Widget components/playlist components/BubbleContainer";
import InlinePlaylistContainer from "../Widget components/playlist components/InlineContainer";
import { allSongsContext } from "../../contexts/allSongsContext";

export default function AllSongsWidget() {
  const { allSongsPlaylist } = useContext(allSongsContext);

  return (
    <GlassWidgetContainer
      style={{ backgroundColor: "#0000", width: "100%", paddingBottom: 15 }}
    >
      <InlinePlaylistContainer
        playlists={[allSongsPlaylist]}
        addPlaylistButton={false}
      />
    </GlassWidgetContainer>
  );
}
