import { View, Text, Pressable, StyleSheet } from "react-native";
import React, { useState } from "react";
import { playNowIcon, songPlayIcons } from "../../../constants/icons";
import { ThemeColors } from "../../../constants/Colors";
import { Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Controls({
  icon,
  size,
  activeIcon = false,
  onPress = () => 0,
  onLongPress = () => 0,
  onPressOut = () => 0,
  iconIdx = 0,
}) {
  const [isActive, setIsActive] = useState(true);
  const [isPressed, setIsPressed] = useState(false);

  function getGradientColors() {
    if (size == 1) {
      return ThemeColors.songPlayer.gradient;
    } else if (size == 2) {
      return [ThemeColors.songPlayer.light1, ThemeColors.songPlayer.light1];
    } else
      return [ThemeColors.songPlayer.light1, ThemeColors.songPlayer.light1];
  }
  function getIcon() {
    if (typeof icon == "string") {
      return songPlayIcons[icon];
    }
    return songPlayIcons[icon[iconIdx]];
  }

  function pressHandler() {
    setIsActive(!isActive);
    onPress();
  }

  return (
    <Pressable
      style={[
        styles.controlButtonContainer,
        { transform: [{ scale: isPressed ? 0.975 : 1 }] },
      ]}
      onPressIn={() => setIsPressed(1)}
      onPressOut={() => {
        setIsPressed(0);
        onPressOut();
      }}
      onPress={pressHandler}
      onLongPress={onLongPress}
    >
      <LinearGradient
        style={[styles.controlButton, styles["size" + size]]}
        colors={getGradientColors()}
        start={[0, 0]}
        end={[1, 1]}
      >
        <Image
          source={getIcon()}
          style={[styles.icon, size == 1 ? styles.size1Icon : {}]}
        />
        <View
          style={[
            styles.activeIndicator,
            { display: activeIcon && isActive ? "flex" : "none" },
          ]}
        ></View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  size1: {
    backgroundColor: ThemeColors.songPlayer.primary,
    width: 55,
    height: 55,
  },
  size1Icon: {
    width: 14,
  },
  size2: {
    backgroundColor: ThemeColors.songPlayer.light1,
    width: 45,
    height: 45,
  },
  size3: {
    backgroundColor: ThemeColors.songPlayer.light2,
    width: 40,
    height: 40,
  },

  controlButtonContainer: {
    overflow: "hidden",
    borderRadius: "50%",
  },
  controlButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  icon: {
    width: 13,
    objectFit: "contain",
  },
  activeIndicator: {
    width: 2,
    height: 2,
    backgroundColor: ThemeColors.components.primary,
    position: "absolute",
    bottom: "20%",
    left: "50%",
    transform: [{ translateX: "-50%" }],
    borderRadius: "50%",
  },
});
