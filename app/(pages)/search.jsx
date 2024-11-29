import {
  View,
  TextInput,
  ImageBackground,
  StyleSheet,
  ScrollView,
} from "react-native";
import React from "react";
import { ThemeColors } from "../../constants/Colors";
import { searchBgImg } from "../../constants/icons";
import SearchWidget from "../../components/Widgets/searchWidget";

export default function Home() {
  return (
    <ImageBackground
      source={searchBgImg}
      style={styles.pageScrollContainer}
      imageStyle={{
        resizeMode: "contain",
        opacity: 0.6,
        transform: [{ scale: 1.1 }, { translateY: "-7%" }],
      }}
    >
      <ScrollView
        style={styles.pageScroll}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageContainer}>
          <SearchWidget />
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  pageScrollContainer: {
    width: "100%",
    height: "100%",
    backgroundColor: ThemeColors.components.primary,
  },
  pageScroll: {
    width: "100%",
    height: "100%",
  },
  pageContainer: {
    color: ThemeColors.text.primary,
    flex: 1,
    display: "flex",
    alignItems: "center",
    paddingVertical: 10,
    paddingBottom: 90,
    gap: 10,
  },
});
