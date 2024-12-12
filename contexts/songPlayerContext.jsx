import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from "expo-av";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { allSongsContext } from "./allSongsContext";
import { playlistsContext } from "./playlistsContext";

export const SongPlayerContext = createContext();

export function SongPlayerContextProvider({ children }) {
  const { getSongById, allSongsPlaylist } = useContext(allSongsContext);
  const { queue, setQueue, getPlaylistById } = useContext(playlistsContext);

  // playnext handler right here:
  const [isAutoPlay, setisAutoPlay] = useState(false);

  // General player variables
  const [songId, setSongId] = useState(-1);
  const [songQueueIdx, setSongQueueIdx] = useState(0);
  const [songDetails, setSongDetails] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState();
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play song even in IOS silent mode
  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      interruptionModeIOS: InterruptionModeIOS.DuckOthers,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
      playThroughEarpieceAndroid: false,
    });
  }, []);

  // On song's set
  const firstUpdate = useRef(true);
  useEffect(() => {
    const loadSound = async () => {
      const songFromDB = getSongById(songId);
      setSongDetails(songFromDB);
      try {
        const { sound } = await Audio.Sound.createAsync({
          uri: songFromDB.source,
        });
        setIsPlaying(false);
        setSound(sound);

        await sound.getStatusAsync();
        if (isAutoPlay) {
          setIsPlaying(true);
        }

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis);
            if (status.didJustFinish) {
              changeSongByIdx(songId + 1, true);
            }
          }
        });
      } catch (err) {
        return 0;
      }
    };

    if (firstUpdate.current) {
      firstUpdate.current = false;
    } else loadSound();
  }, [songId]);

  // Song play/pause handler
  useEffect(() => {
    const fn = async () => {
      if (!sound) {
        setIsPlaying(false);
        return null;
      }
      if (isPlaying) {
        await sound.playAsync();
      } else {
        sound.pauseAsync();
      }
    };
    fn();
  }, [isPlaying]);

  // Unload the song on clean up
  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  // Auto Deactivating autoPlay
  useEffect(() => {
    if (isAutoPlay) {
      setisAutoPlay(false);
    }
  }, [isAutoPlay]);

  function getDuration(millis) {
    let totalSeconds = Math.floor(millis / 1000);
    let totalMinutes = Math.floor(totalSeconds / 60);
    let hours = Math.floor(totalMinutes / 60);

    let minutes = totalMinutes - hours * 60;
    let seconds = totalSeconds - minutes * 60 - hours * 60 * 60;

    return `${hours ? hours + ":" : ""}${minutes < 10 ? "0" : ""}${minutes}:${
      seconds < 10 ? "0" : ""
    }${seconds}`;
  }

  /* Player Controls */
  async function playPauseHandler() {
    if (sound) {
      setIsPlaying(!isPlaying);
    }
  }
  async function updateSoundPosition(newPosition) {
    if (!sound) return null;
    await sound.setPositionAsync(newPosition);
  }
  function changeSongByIdx({
    id = null,
    idx = null,
    isAutoPlay = false,
    fromPlaylistId = null,
  }) {
    // This function needs a lot of optimization!!!!

    // We create a temporary queue
    //// depending on the playlist the song pressed is from, this temporary queue is set
    //// It could be a playlist, all songs or the previous queue
    let TempQueue = [];
    if (fromPlaylistId === null) {
      TempQueue = allSongsPlaylist.songs;
    } else if (fromPlaylistId === -1) {
      TempQueue = queue;
    } else {
      TempQueue = getPlaylistById(fromPlaylistId).songs;
    }

    let newSongId;
    if (id) {
      // If a song's id is passed, we do the following:
      newSongId = id;
      setSongQueueIdx(queue.findIndex((x) => x == id));
    } else {
      // If an index is passed, we do the following instead:
      let moduloIdx = idx % TempQueue.length;
      if (moduloIdx < 0) moduloIdx += TempQueue.length;
      setSongQueueIdx(moduloIdx);
      newSongId = TempQueue[moduloIdx];
    }
    if (fromPlaylistId !== -1) setQueue(TempQueue);

    if (newSongId == songId) return 0;

    setisAutoPlay(isAutoPlay);
    setIsPlaying(false);
    setSongId(newSongId);
  }
  function setPlaybackRate(rate) {
    if (!sound) return null;
    sound.setRateAsync(rate);
  }
  function playSong() {
    setIsPlaying(true);
  }
  function pauseSong() {
    setIsPlaying(false);
  }
  function togglePlay() {
    setIsPlaying(!isPlaying);
  }
  function playNext() {
    changeSongByIdx({
      idx: songQueueIdx + 1,
      isAutoPlay: true,
      fromPlaylistId: -1,
    });
  }
  function playPrevious() {
    changeSongByIdx({
      idx: songQueueIdx - 1,
      isAutoPlay: true,
      fromPlaylistId: -1,
    });
  }
  return (
    <SongPlayerContext.Provider
      value={{
        songDetails,
        position,
        duration,
        isPlaying,
        getDuration,
        updateSoundPosition,
        setPlaybackRate,
        changeSongByIdx,
        playSong,
        pauseSong,
        togglePlay,
        playNext,
        playPrevious,
        playPauseHandler,
      }}
    >
      {children}
    </SongPlayerContext.Provider>
  );
}
