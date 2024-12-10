import React, { createContext, useState } from "react";
import allPlaylistsJSON from "../client/json data/playlists.json";

export const playlistsContext = createContext();

export default function PlaylistsContextProvider({ children }) {
  const [playlists, setPlaylists] = useState(allPlaylistsJSON);
  const [queue, setQueue] = useState([]);

  function getAllPlaylists() {
    return playlists;
  }

  return (
    <playlistsContext.Provider value={{ getAllPlaylists }}>
      {children}
    </playlistsContext.Provider>
  );
}
