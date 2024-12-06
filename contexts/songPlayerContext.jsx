import { Audio } from "expo-av";
import { createContext, useEffect, useState } from "react";
import { getSongs } from "../Test Server/dbSongAccess";

export const SongPlayerContext = createContext();

export function SongPlayerContextProvider({ children }) {
  // DataBase access
  const allSongsFormDB = getSongs();

  // playnext handler right here:
  const [isAutoPlay, setisAutoPlay] = useState(false);

  // General player variables
  const [songIdx, setSongIdx] = useState(0);
  const [songDetails, setSongDetails] = useState();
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
  useEffect(() => {
    const loadSound = async () => {
      setSongDetails(allSongsFormDB[songIdx]);
      try {
        const { sound } = await Audio.Sound.createAsync(
          allSongsFormDB[songIdx].audioSource
        );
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
              changeSongByIdx(songIdx + 1);
            }
          }
        });
      } catch (err) {
        console.log(err, "the err - bad url e.g.");
      }
    };
    loadSound();
  }, [songIdx]);

  // Song play/pause handler
  useEffect(() => {
    const fn = async () => {
      if (isPlaying && sound) {
        await sound.playAsync();
      } else {
        await sound.pauseAsync();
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

  function getDuration(millis) {
    let minutes = Math.floor(millis / 1000 / 60);
    let seconds = Math.floor(millis / 1000 - minutes * 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  /* Player Controls */
  async function playPauseHandler() {
    if (sound) {
      setIsPlaying(!isPlaying);
    }
  }
  function updateSoundPosition(newPosition) {
    sound.setPositionAsync(newPosition);
  }
  function changeSongByIdx(idx) {
    setSongIdx(idx % allSongsFormDB.length);
  }
  function setPlaybackRate(rate) {
    sound.setRateAsync(rate);
  }
  function playSong() {
    setIsPlaying(true);
  }
  function pauseSong() {
    setIsPlaying(false);
  }
  function playNext() {
    setisAutoPlay(true);
    setSongIdx((songIdx + 1) % allSongsFormDB.length);
  }
  function playPrevious() {
    setSongIdx((songIdx - 1) % allSongsFormDB.length);
  }
  return (
    <SongPlayerContext.Provider
      value={{
        position,
        duration,
        isPlaying,
        songDetails,
        getDuration,
        updateSoundPosition,
        setPlaybackRate,
        changeSongByIdx,
        playSong,
        pauseSong,
        playNext,
        playPrevious,
        playPauseHandler,
      }}
    >
      {children}
    </SongPlayerContext.Provider>
  );
}
