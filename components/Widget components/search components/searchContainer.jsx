import { View, Text, StyleSheet } from "react-native";
import SearchBar from "./searchBar";

export default function SearchContainer() {
  return (
    <View styles={styles.searchContainer}>
      <SearchBar />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    width: "100%",
    backgroundColor: "#0f0",
  },
});
