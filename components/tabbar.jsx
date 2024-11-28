import { View, Image, StyleSheet } from "react-native";
import { useLinkBuilder } from "@react-navigation/native";
import { Text, PlatformPressable } from "@react-navigation/elements";
import { ThemeColors } from "../constants/Colors";
import { tabIcons } from "../constants/icons";
import { BlurView } from "expo-blur";
import { DefaultTextStyle } from "../constants/TextStyle";

export default function Tabbar({ state, descriptors, navigation }) {
  const { buildHref } = useLinkBuilder();

  return (
    <BlurView
      intensity={10}
      tint="systemUltraThinMaterialDark"
      style={styles.tabBarContainer}
    >
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          if (!Object.keys(tabIcons).includes(label)) {
            return null;
          }

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <PlatformPressable
              href={buildHref(route.name, route.params)}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabIconContainer}
              key={index}
            >
              <Image
                source={tabIcons[label][isFocused ? 1 : 0]}
                style={styles.tabIcon}
              />
              <Text
                style={[
                  DefaultTextStyle(10),
                  {
                    color: isFocused
                      ? ThemeColors.brand.primary
                      : ThemeColors.text.primary,
                  },
                  styles.tabIconText,
                ]}
              >
                {String(label).charAt(0).toUpperCase() + String(label).slice(1)}
              </Text>
            </PlatformPressable>
          );
        })}
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    background: "none",
    width: "90%",
    position: "absolute",
    bottom: 25,
    left: "50%",
    transform: [{ translateX: "-50%" }],
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
  tabBar: {
    height: 60,
    backgroundColor: ThemeColors.glass.primary,
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
  },
  tabIconContainer: {
    width: 45,
    height: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
  },
  tabIconText: {
    marginBottom: -4,
  },
  tabIcon: {
    height: 18,
    objectFit: "contain",
  },
});
