import GlassWidgetContainer from "../Widget components/GlassWidget";
import SongList from "../Widget components/song components/SongList";

export default function SongListWidget({ widgetTitle = "" }) {
  return (
    <GlassWidgetContainer title={widgetTitle}>
      <SongList
        songs={[
          {
            title: "CLOUDS AS WITNESSES",
            artist: "$UICIDEBOY$",
            duration: 180,
            thumbnail: "",
          },
          {
            title: "Starstrukk",
            artist: "3OH!3 • Katy Perry",
            duration: 180,
            thumbnail: "",
          },
          {
            title: "Angels In Tibet (Audio)",
            artist: "Amaarae",
            duration: 180,
            thumbnail: "",
          },
        ]}
      />
    </GlassWidgetContainer>
  );
}
