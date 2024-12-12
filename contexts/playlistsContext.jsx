import React, { createContext, useContext, useEffect, useState } from "react";
import allPlaylistsJSON from "../client/json data/playlists.json";
import { allSongsContext } from "./allSongsContext";

export const playlistsContext = createContext();

export default function PlaylistsContextProvider({ children }) {
  const { allSongsPlaylist, getSongById } = useContext(allSongsContext);
  const [playlists, setPlaylists] = useState(allPlaylistsJSON);

  function getAllPlaylists() {
    return playlists;
  }

  function getPlaylistById(playlistId) {
    if (playlistId == -1) return allSongsPlaylist;
    let playlistIdx = playlists.findIndex((pl) => pl.id == playlistId);
    return playlists[playlistIdx];
  }

  // Queue
  const [queue, setQueue] = useState([]);

  return (
    <playlistsContext.Provider
      value={{
        getAllPlaylists,
        getPlaylistById,
        queue,
        setQueue,
      }}
    >
      {children}
    </playlistsContext.Provider>
  );
}
