import { Stack } from "expo-router";
import Header from "../components/header";
import { StatusBar } from "expo-status-bar";

export default function AppLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          header: (props) => <Header {...props} />,
        }}
      />
      <StatusBar style="dark" />
    </>
  );
}
