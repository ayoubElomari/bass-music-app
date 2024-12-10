import { useContext, useState } from "react";
import GlassWidgetContainer from "../Widget components/GlassWidget";
import PlaylistBubbleContainer from "../Widget components/playlist components/BubbleContainer";
import InlinePlaylistContainer from "../Widget components/playlist components/InlineContainer";
import { playlistsContext } from "../../contexts/playlistsContext";

export default function PlaylistsWidget({ widgetTitle = "", bubble = false }) {
  const { getAllPlaylists } = useContext(playlistsContext);
  const [playlists, setPlaylists] = useState(getAllPlaylists());

  return (
    <GlassWidgetContainer title={widgetTitle}>
      {bubble ? (
        <PlaylistBubbleContainer playlists={playlists} />
      ) : (
        <InlinePlaylistContainer playlists={playlists} />
      )}
    </GlassWidgetContainer>
  );
}
