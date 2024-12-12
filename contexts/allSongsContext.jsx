import { createContext, useEffect, useState } from "react";
import AllSongsJSON from "../client/json data/allSongs.json";
import * as FileSystem from "expo-file-system";

export const allSongsContext = createContext();

export function AllSongsContextProvider({ children }) {
  const [allSongs, setAllSongs] = useState([]);
  useEffect(() => {
    let songs = [];

    AllSongsJSON.forEach((songJson) => {
      songs.push({
        ...songJson,
        source: songJson.source,
      });
    });
    setAllSongs(songs);
  }, []);

  useEffect(() => {
    // Changing the allsongs.json file using expo-file-system
    // Make sure to handle the first call wich is false
  }, [allSongs]);

  function getAllSongs() {
    return allSongs;
  }
  function getSongById(id) {
    if (id < 0) return {};
    let song = allSongs.find((s) => s.id == id);

    return song;
  }
  function getSongsByIdList(idList) {
    return idList.map((id) => allSongs.find((s) => s.id == id));
  }
  function getAllSongsPlaylistLength() {
    return allSongs.length;
  }

  // All songs Playlist
  const [allSongsPlaylist, setAllSongsPlaylist] = useState({});
  useEffect(() => {
    const songIdxs = allSongs.map((s) => s.id);

    setAllSongsPlaylist({
      id: -1,
      name: "All Songs",
      auto_download: false,
      songs: songIdxs,
    });
  }, [allSongs]);
  return (
    <allSongsContext.Provider
      value={{
        getAllSongs,
        getSongById,
        getSongsByIdList,
        getAllSongsPlaylistLength,
        allSongsPlaylist,
      }}
    >
      {children}
    </allSongsContext.Provider>
  );
}

/* 

    // Downloading songs
    const fn = (songs) => {
      songs.forEach(async (song) => {
        const callback = (downloadProgress) => {
          const progress =
            downloadProgress.totalBytesWritten /
            downloadProgress.totalBytesExpectedToWrite;
          console.log("Progress: ", Math.floor(progress * 100));
        };
        async function ensureDirExists(dir) {
          const dirInfo = await FileSystem.getInfoAsync(dir);
          if (!dirInfo.exists) {
            console.log("Gif directory doesn't exist, creating…");
            await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
          }
        }

        const downloadDir = FileSystem.documentDirectory + "songs/";
        ensureDirExists(downloadDir);

        const downloadResumable = FileSystem.createDownloadResumable(
          song.uri,
          downloadDir + song.title,
          {},
          callback
        );

        try {
          console.log("Started downloading 505 ");
          const { uri } = await downloadResumable.downloadAsync();
          console.log("Finished downloading " + song.title + " to ", uri);
        } catch (e) {
          console.error(e);
        }
      });
    };
    fn([
      {
        uri: "https://example.com/song.mp3",
        title: "【Ado】踊",
      },
      {
        uri: "https://example.com/song.mp3",
        title: "【Ado】新時代 (ウタ from ONE PIECE FILM RED)",
      },
      {
        uri: "https://example.com/song.mp3",
        title: "【LIVE映像】unravel 日本武道館 2023.8.30【Ado】",
      },
      {
        uri: "https://example.com/song.mp3",
        title: "METAMORPHOSIS (Slowed + Reverb)",
      },
    ]);
*/
