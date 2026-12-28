import { Text, View, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/profile" asChild>
      <Pressable>
        <text>Profile</text>
      </Pressable>
      </Link>
      <Link href="/students">
      <Pressable>
        <text>Profile</text>
      </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});