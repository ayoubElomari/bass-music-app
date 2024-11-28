import GlassWidgetContainer from "../Widget components/GlassWidget";
import PlaylistBubbleContainer from "../Widget components/playlist components/BubbleContainer";

export default function MyPlaylistsWidget({ widgetTitle = "" }) {
  return (
    <GlassWidgetContainer title={widgetTitle}>
      <PlaylistBubbleContainer
        playlists={[
          { name: "Chill ahh" },
          { name: "Not bad" },
          { name: "When in BMW chillin'" },
          { name: "Enjoy my musix" },
          { name: "For studying" },
        ]}
      />
    </GlassWidgetContainer>
  );
}
