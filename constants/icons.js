// Dev
export const devThumbnail = require("../assets/images/Dev/Example thumbnail.jpg");
export const randomThumbnail = (idx = -1) => {
  const thumbnails = [
    require("../assets/images/Dev/Example thumbnail 2.jpg"),
    require("../assets/images/Dev/Example thumbnail 3.png"),
    require("../assets/images/Dev/Example thumbnail 4.jpg"),
    require("../assets/images/Dev/Example thumbnail 5.jpg"),
    require("../assets/images/Dev/Example thumbnail 6.jpg"),
    require("../assets/images/Dev/Example thumbnail 7.jpg"),
    require("../assets/images/Dev/Example thumbnail 8.webp"),
  ];
  let randomInt = 4;
  return thumbnails[idx == -1 ? randomInt : idx];
};

// Brand
export const appLogo = require("../assets/images/branding/Bass-Logo.png");
export const appIcon = require("../assets/images/branding/Bass-Logo-Icon.png");

// Background images
export const homeBgImg = require("../assets/images/page backgrounds/HomePage.png");
export const searchBgImg = require("../assets/images/page backgrounds/SearchPage.png");
export const playlistsBgImg = require("../assets/images/page backgrounds/PlaylistsPage.png");
export const profileBgImg = require("../assets/images/page backgrounds/ProfilePage.png");

// Searchbar
export const searchIcon = require("../assets/images/Other icons/search icon black.png");

// playlist components
export const goToIcon = require("../assets/images/Other icons/go to Icon.png");

// Song component icons
export const optionDotsIcon = require("../assets/images/Other icons/option dots.png");
export const XCloseIcon = require("../assets/images/Other icons/x icon.png");
export const playNowIcon = require("../assets/images/Other icons/play icon.png");
export const playingIcon = require("../assets/images/Other icons/playing.png");
export const playNextIcon = require("../assets/images/Other icons/Play next icon.png");
export const downloadIcon = require("../assets/images/Other icons/download icon.png");
export const addIcon = require("../assets/images/Other icons/add to playlist icon.png");

// Song player
export const songPlayIcons = {
  shuffle: require("../assets/images/Player icons/shuffle.png"),
  playPrevious: require("../assets/images/Player icons/play-previous.png"),
  playNext: require("../assets/images/Player icons/play-next.png"),
  cast: require("../assets/images/Player icons/cast.png"),
  download: require("../assets/images/Player icons/download.png"),
  playing: require("../assets/images/Player icons/playing.png"),
  paused: require("../assets/images/Player icons/paused.png"),
};
export const tabbarPlayerIcons = {
  paused: require("../assets/images/Player icons/paused-filled-brand-color.png"),
  playing: require("../assets/images/Player icons/playing-brand-color.png"),
  playNext: require("../assets/images/Player icons/play-next-filled-white.png"),
};

// Tab icons
export const tabIcons = {
  home: [
    require("../assets/images/tab icons/home.png"),
    require("../assets/images/tab icons/active/home.png"),
  ],
  search: [
    require("../assets/images/tab icons/search.png"),
    require("../assets/images/tab icons/active/search.png"),
  ],
  playlists: [
    require("../assets/images/tab icons/playlists.png"),
    require("../assets/images/tab icons/active/playlists.png"),
  ],
  profile: [
    require("../assets/images/tab icons/profile.png"),
    require("../assets/images/tab icons/active/profile.png"),
  ],
};

export const cloudIcons = {
  downloading: require("../assets/images/download cloud icons/downloading.png"),
  neutral: require("../assets/images/download cloud icons/neutral.png"),
  failed: require("../assets/images/download cloud icons/failed.png"),
};

// Other
export const arrowUpIcon = require("../assets/images/Other icons/arrow up icon.png");
