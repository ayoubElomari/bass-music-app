import { Audio } from "expo-av";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { getSongs } from "../server/dbSongAccess";
import { allSongsContext } from "./allSongsContext";

export const SongPlayerContext = createContext();

export function SongPlayerContextProvider({ children }) {
  const { getSongById, getPlaylistLength } = useContext(allSongsContext);

  // playnext handler right here:
  const [isAutoPlay, setisAutoPlay] = useState(false);

  // General player variables
  const [songIdx, setSongIdx] = useState(-1);
  const [songDetails, setSongDetails] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState();
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play song even in IOS silent mode
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    });
  }, []);

  // On song's set
  const firstUpdate = useRef(true);
  useEffect(() => {
    const loadSound = async () => {
      const songFromDB = getSongById(songIdx);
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
              changeSongByIdx(songIdx + 1, true);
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
  }, [songIdx]);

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
  function changeSongByIdx(idx, isAutoPlay = false) {
    let moduloIdx = idx % getPlaylistLength();
    if (moduloIdx < 0) moduloIdx += getPlaylistLength();

    if (moduloIdx == songIdx) return 0;

    setisAutoPlay(isAutoPlay);
    setIsPlaying(false);
    setSongIdx(moduloIdx);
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
    changeSongByIdx(songIdx + 1, true);
  }
  function playPrevious() {
    changeSongByIdx(songIdx - 1, true);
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
