import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
import { ThemeColors } from "../../../constants/Colors";
import { DefaultTextStyle } from "../../../constants/TextStyle";

export default function SearchBar() {
  const [searchInputValue, setSearchInputValue] = useState("");

  function searchSubmitHandler() {}
  return (
    <View styles={styles.searchInputContainer}>
      <Text style={DefaultTextStyle()}>Yo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  searchInputContainer: {
    width: "50%",
    height: 500,
    backgroundColor: "#f00",
  },
  searchInput: {
    width: "100%",
  },
});
