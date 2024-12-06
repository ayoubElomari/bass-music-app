const testDbSongs = [
  {
    title: "METAMORPHOSIS (Slowed + Reverb)",
    artist: "INTERWORLD",
    audioSource: require("./METAMORPHOSIS (Slowed + Reverb).mp3"),
  },
  {
    title: "Bad Boy (slowed + reverb)",
    artist: "Cascada",
    audioSource: require("./Ananymous.mp3"),
  },
  {
    title: "【Ado】新時代 (ウタ from ONE PIECE FILM RED)",
    artist: "Ado",
    audioSource: require("./Anany 2.mp3"),
  },
  {
    title: "【LIVE映像】unravel  日本武道館 2023.8.30【Ado】",
    artist: "Ado",
    audioSource: require("./Ananym 3.mp3"),
  },
];

export function getSongs() {
  return testDbSongs;
}
