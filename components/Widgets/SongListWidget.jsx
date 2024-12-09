import { useContext } from "react";
import GlassWidgetContainer from "../Widget components/GlassWidget";
import SongList from "../Widget components/song components/SongList";
import { allSongsContext } from "../../contexts/allSongsContext";

export default function SongListWidget({ widgetTitle = "" }) {
  const { getAllSongs } = useContext(allSongsContext);

  return (
    <GlassWidgetContainer title={widgetTitle}>
      <SongList songs={getAllSongs()} />
    </GlassWidgetContainer>
  );
}
