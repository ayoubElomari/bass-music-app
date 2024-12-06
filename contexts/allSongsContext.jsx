import { createContext, useEffect, useState } from "react";
import AllSongsJSON from "../client/json data/allSongs.json";

export const allSongsContext = createContext();

export function AllSongsContextProvider({ children }) {
  const [allSongs, setAllSongs] = useState(AllSongsJSON);

  useEffect(() => {
    // Changing the allsongs.json file using expo-file-system
    // Make sure to handle the first call wich is false
  }, [allSongs]);

  return (
    <allSongsContext.Provider value={{ allSongs }}>
      {children}
    </allSongsContext.Provider>
  );
}
