import { View, Text, StyleSheet } from "react-native";
import SearchBar from "./searchBar";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import SearchKeyword from "./searchKeyword";
import { useState } from "react";

export default function SearchContainer() {
  const [previousSearch, setPreviousSearch] = useState([]);
  const [suggested, setSuggested] = useState([]);

  return (
    <View style={styles.container}>
      <SearchBar />
      <View
        style={[
          styles.searchKeywordsContainer,
          !previousSearch.length && !suggested.length
            ? { display: "none" }
            : {},
        ]}
      >
        <View style={styles.previouslySearchedContainer}>
          <Text
            style={[
              DefaultTextStyle(14, "Medium"),
              !previousSearch.length ? { display: "none" } : {},
            ]}
          >
            Previously searched for
          </Text>
          <View style={styles.keywordContainer}>
            {previousSearch.map((keyword, i) => (
              <SearchKeyword key={i} keyword={keyword} isPrevious={1} />
            ))}
          </View>
        </View>
        <View style={styles.suggestionSearchContainer}>
          <Text
            style={[
              DefaultTextStyle(14, "Medium"),
              !suggested.length ? { display: "none" } : {},
            ]}
          >
            Keyword suggestion
          </Text>
          <View style={styles.keywordContainer}>
            {suggested.map((keyword, i) => (
              <SearchKeyword key={i} keyword={keyword} isPrevious={false} />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
  },
  searchKeywordsContainer: {
    width: "100%",
    display: "flex",
    paddingTop: 8,
    gap: 8,
  },
  keywordContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
});
