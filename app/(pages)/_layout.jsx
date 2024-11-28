import { View, Text } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import Tabbar from "../../components/tabbar";

export default function PageLayout() {
  return (
    <Tabs tabBar={(props) => <Tabbar {...props} />}>
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="playlists"
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
