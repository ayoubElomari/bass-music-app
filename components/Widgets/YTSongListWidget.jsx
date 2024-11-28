import GlassWidgetContainer from "../Widget components/GlassWidget";
import YTSongList from "../Widget components/song components/YTSongList";

export default function YTSongListWidget({ widgetTitle = "" }) {
  return (
    <GlassWidgetContainer title={widgetTitle}>
      <YTSongList
        songs={[
          {
            title:
              "【LIVE映像】愛して愛して愛して PEACOCK THEATER  Los Angeles, CA 2024.3.29【Ado】",
            artist: "Ado",
            thumbnail: "",
          },
          {
            title: "【LIVE映像】unravel  日本武道館 2023.8.30【Ado】",
            artist: "Ado",
            thumbnail: "",
          },
          {
            title: "【Ado】新時代 (ウタ from ONE PIECE FILM RED)",
            artist: "Ado",
            thumbnail: "",
          },
        ]}
      />
    </GlassWidgetContainer>
  );
}
