import { StyleSheet, View, Text, Pressable } from "react-native";
import { BlurView } from "expo-blur";
import { ThemeColors } from "../../constants/Colors";
import { DefaultTextStyle } from "../../constants/TextStyle";

export default function GlassWidgetContainer({ title = "", style, children }) {
  return (
    <BlurView intensity={0} tint="dark" style={[styles.blurLayer, style]}>
      <Pressable style={styles.container}>
        <Text
          style={[
            DefaultTextStyle(18, "Medium"),
            styles.widgetHeader,
            title == "" ? { display: "none" } : {},
          ]}
        >
          {title}
        </Text>
        <View>{children}</View>
      </Pressable>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  blurLayer: {
    width: "90%",
    backgroundColor: ThemeColors.glass.widgets,
    borderRadius: 12,
    paddingTop: 20,
    paddingBottom: 20,
  },
  container: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    gap: 10,
  },
  widgetHeader: {
    paddingHorizontal: 20,
  },
});
