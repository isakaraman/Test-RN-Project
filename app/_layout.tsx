import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: "My To Do List",
        headerTitleAlign: "center",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 25,
          color: "white",
        },
        headerStyle: {
          backgroundColor: "#f15050ff",
        },
      }}
    ></Stack>
  );
}
