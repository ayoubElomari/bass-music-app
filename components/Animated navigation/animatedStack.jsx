import React from "react";
import Header from "../header";
import { Easing } from "react-native-reanimated";
import { JsStack } from "./JsStack";

export default function AnimatedStack({ children }) {
  return (
    <JsStack
      screenOptions={{
        header: (props) => <Header {...props} />,
        headerMode: "screen",
        cardOverlayEnabled: true, // Enable card overlay for transitions
        gestureEnabled: true, // Enable gesture-based navigation
        cardStyleInterpolator: ({ current, next, layouts }) => {
          const INITIAL_TRANSLATE_X_MULTIPLIER = 1.6;
          const NEXT_TRANSLATE_X_MULTIPLIER = 0;

          // Calculate translateX for the current screen
          const translateX = current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [
              INITIAL_TRANSLATE_X_MULTIPLIER * layouts.screen.width,
              0,
            ],
            extrapolate: "clamp",
          });

          // Calculate translateX for the next screen (if exists)
          const nextTranslateX = next
            ? next.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  0,
                  NEXT_TRANSLATE_X_MULTIPLIER * layouts.screen.width,
                ],
                extrapolate: "clamp",
              })
            : 0;

          // Define the rotation values for a pronounced page-closing effect
          const ROTATE_VALUES = ["60deg", "45deg", "30deg", "15deg", "0deg"];

          // Interpolate the rotation with custom easing to speed up towards the end
          const rotate = current.progress.interpolate({
            inputRange: [0, 0.25, 0.5, 0.75, 1],
            outputRange: ROTATE_VALUES,
            extrapolate: "clamp",
          });

          // Define a custom easing function that accelerates towards the end
          const customEasing = Easing.bezier(0.5, 0.1, 0.5, 1.0);

          const INITIAL_SCALE = 1.6;
          const FINAL_SCALE = 1.2;
          // Calculate scale for zooming effect on the next screen
          const scale = next
            ? next.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [1, FINAL_SCALE],
                extrapolate: "clamp",
              })
            : current.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [INITIAL_SCALE, 1],
                extrapolate: "clamp",
              });

          const transform = [
            { perspective: 1000 },
            { translateX },
            { translateX: nextTranslateX },
            { rotateY: rotate },
            { scale },
          ];

          const OVERLAY_OPACITY_MAX = 0.5;
          const NEXT_SCREEN_OPACITY_MIN = 0.8;

          const overlayOpacity = current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, OVERLAY_OPACITY_MAX],
            extrapolate: "clamp",
          });

          const nextScreenOpacity = current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [NEXT_SCREEN_OPACITY_MIN, 1],
            extrapolate: "clamp",
          });

          // Return styles for card and overlay
          return {
            cardStyle: {
              transform,
              opacity: nextScreenOpacity,
              transitionTimingFunction: customEasing, // Apply custom easing to the transition
            },
            overlayStyle: { opacity: overlayOpacity },
          };
        },
      }}
    >
      {children}
    </JsStack>
  );
}
