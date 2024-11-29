import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Animated,
  useAnimatedValue,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { appIcon, randomThumbnail } from "../../constants/icons";
import SongList from "../../components/Widget components/song components/SongList";
import Header from "../../components/header";
import { DefaultTextStyle } from "../../constants/TextStyle";
import { ThemeColors } from "../../constants/Colors";
import { useState } from "react";

export default function PlaylistPage() {
  const scrollAnimationValue = useAnimatedValue(0);
  const songContainerGradientOpacity = useAnimatedValue(1);

  function scrollHandler(e) {
    let scrollY = e.nativeEvent.contentOffset.y;
    if (scrollY > 100) {
      Animated.timing(scrollAnimationValue, {
        toValue: 100,
        duration: 100,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(scrollAnimationValue, {
        toValue: 0,
        duration: 100,
        useNativeDriver: false,
      }).start();
    }

    // Handeling scrolling to the very bottom to hide the shade
    let mHeight = e.nativeEvent.layoutMeasurement.height;
    let cSize = e.nativeEvent.contentSize.height;
    if (Math.ceil(mHeight + scrollY + 20) >= cSize) {
      Animated.timing(songContainerGradientOpacity, {
        toValue: 0,
        duration: 50,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(songContainerGradientOpacity, {
        toValue: 1,
        duration: 50,
        useNativeDriver: false,
      }).start();
    }
  }

  return (
    <View style={styles.playlistPageContainer}>
      <Header
        style={{ backgroundColor: "#0000", position: "absolute", zIndex: 1 }}
      />
      <View style={styles.playlistThumbnailContainer}>
        <Image source={randomThumbnail()} style={styles.playlistThumbnail} />
        <LinearGradient
          colors={[
            ThemeColors.glass.primary,
            "#0000",
            ThemeColors.glass.primary,
          ]}
          style={styles.playlistThumbnailVignette}
        ></LinearGradient>
        <View style={[styles.playlistDetailsContainer]}>
          <Text style={[DefaultTextStyle(20, "Medium"), styles.playlistName]}>
            Chill ahh array
          </Text>
          <Text style={[DefaultTextStyle(14), styles.playlistDetails]}>
            15 songs
          </Text>
        </View>
      </View>

      <Animated.View
        style={[
          styles.playlistSongsContainer,
          {
            height: scrollAnimationValue.interpolate({
              inputRange: [0, 100],
              outputRange: ["55%", "70%"],
            }),
          },
        ]}
      >
        <ScrollView onScroll={scrollHandler} style={styles.playlistSongs}>
          <View style={styles.horizantalPadding}></View>
          <SongList
            songs={[
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "CLOUDS AS WITNESSES",
                artist: "$UICIDEBOY$",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Starstrukk",
                artist: "3OH!3 • Katy Perry",
                duration: 180,
                thumbnail: "",
              },
              {
                title: "Angels In Tibet (Audio)",
                artist: "Amaarae",
                duration: 180,
                thumbnail: "",
              },
            ]}
          />
          <View
            style={[styles.horizantalPadding, styles.horizantalPaddingBottom]}
          >
            <Image source={appIcon} style={styles.appLogo} />
          </View>
        </ScrollView>
        <Animated.View
          style={[
            styles.playlistVignetteContainer,
            {
              opacity: songContainerGradientOpacity,
            },
          ]}
        >
          <LinearGradient
            colors={["#0000", ThemeColors.glass.primary]}
            style={styles.playlistVignette}
          ></LinearGradient>
        </Animated.View>
      </Animated.View>
    </View>
  );
}
const styles = StyleSheet.create({
  playlistPageContainer: {
    height: "100%",
    backgroundColor: ThemeColors.components.primary,
  },
  playlistThumbnailContainer: {
    position: "relative",
    width: "100%",
    flex: 1,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
  },
  playlistThumbnail: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  playlistThumbnailVignette: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  playlistDetailsContainer: {
    position: "absolute",
    bottom: 5,
    left: "50%",
    zIndex: 1,
    transform: [{ translateX: "-50%" }],
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  playlistDetails: {
    marginTop: -8,
    color: ThemeColors.brand.primary,
  },
  playlistSongsContainer: {
    position: "relative",
  },
  playlistSongs: {
    paddingHorizontal: 0,
  },
  playlistVignetteContainer: {
    position: "absolute",
    width: "100%",
    height: "20%",
    bottom: 0,
    pointerEvents: "none",
  },
  playlistVignette: {
    width: "100%",
    height: "100%",
  },
  horizantalPadding: {
    height: 15,
    width: "100%",
  },
  horizantalPaddingBottom: {
    height: 80,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  appLogo: {
    width: 50,
    objectFit: "contain",
  },
});
