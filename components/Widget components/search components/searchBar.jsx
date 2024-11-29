import { View, Image, StyleSheet, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import { ThemeColors } from "../../../constants/Colors";
import { searchIcon } from "../../../constants/icons";

export default function SearchBar() {
  const [searchInputValue, setSearchInputValue] = useState("");
  const [searchIconPressed, setSeachIconPressed] = useState(false);

  function searchSubmitHandler() {}
  return (
    <View style={styles.searchInputContainer}>
      <TextInput
        style={[DefaultTextStyle(14), styles.searchInput]}
        placeholder="Search for a song..."
        value={searchInputValue}
        onChangeText={(text) => setSearchInputValue(text)}
        onSubmitEditing={searchSubmitHandler}
      />
      <Pressable
        onPressIn={() => setSeachIconPressed(true)}
        onPressOut={() => setSeachIconPressed(false)}
        onPress={searchSubmitHandler}
        style={[
          styles.searchIconContainer,
          { opacity: searchIconPressed ? 0.9 : 1 },
        ]}
      >
        <Image source={searchIcon} style={styles.searchIcon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchInputContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  searchInput: {
    width: "100%",
    borderRadius: 5,
    backgroundColor: ThemeColors.components.light,
    color: ThemeColors.text.contrasting,
    paddingHorizontal: 8,
  },
  searchIconContainer: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: "-50%" }],
  },
  searchIcon: {
    width: 16,
    objectFit: "contain",
  },
});
