import { useState } from "react";
import GlassWidgetContainer from "../Widget components/GlassWidget";
import PlaylistBubbleContainer from "../Widget components/playlist components/BubbleContainer";
import InlinePlaylistContainer from "../Widget components/playlist components/InlineContainer";

export default function PlaylistsWidget({ widgetTitle = "", bubble = false }) {
  const [playlists, setPlaylists] = useState([
    { name: "Chill ahh", numberOfSongs: 1 },
    { name: "Not bad", numberOfSongs: 150 },
    {
      name: "When in BMW chillin'",
      numberOfSongs: 420,
    },
    { name: "Enjoy my musix", numberOfSongs: 120 },
    { name: "For studying", numberOfSongs: 0 },
  ]);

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
