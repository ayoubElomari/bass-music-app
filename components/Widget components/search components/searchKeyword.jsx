import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import { searchIcon } from "../../../constants/icons";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";

export default function SearchKeyword({ keyword, isPrevious = false }) {
  const [keywordPressed, setKeywordPressed] = useState(false);

  function keywordPressHandler() {}
  return (
    <Pressable
      onPressIn={() => setKeywordPressed(true)}
      onPressOut={() => setKeywordPressed(false)}
      onPress={keywordPressHandler}
      style={[
        styles.searchKeywordContainer,
        {
          backgroundColor:
            ThemeColors.searchKeywords[
              isPrevious ? "previousSearch" : "suggested"
            ],
          borderColor:
            ThemeColors.searchKeywords[
              isPrevious ? "borderPreviousSearch" : "borderSuggested"
            ],
        },
        {
          filter: [{ brightness: keywordPressed ? 0.9 : 1 }],
        },
      ]}
    >
      <Text
        style={[DefaultTextStyle(), styles.searchkeyword]}
        numberOfLines={1}
      >
        {keyword}
      </Text>
      <Image source={searchIcon} style={styles.searchIcon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  searchKeywordContainer: {
    height: 25,
    maxWidth: 150,
    paddingHorizontal: 8,
    borderRadius: 3,
    borderWidth: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  searchIcon: {
    width: 12,
    objectFit: "contain",
    filter: [{ invert: "100%" }],
  },
});
