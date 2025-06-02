"use client";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {
  Linking,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";

export default function SocialIcons() {
  const { width } = useWindowDimensions();

  const isVerySmall = width < 350;
  const isSmall = width < 400;
  const isMedium = width < 768;
  const isDesktop = width >= 768;

  // Adjust icon size based on screen width
  const iconSize = isVerySmall ? 20 : isSmall ? 22 : isDesktop ? 28 : 24;
  // Adjust icon spacing based on screen width
  const iconGap = isVerySmall ? 16 : isSmall ? 20 : isDesktop ? 32 : 24;

  return (
    <View style={styles.container}>
      <View style={[styles.socialRow, { gap: iconGap }]}>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL(
              "https://www.facebook.com/profile.php?id=61575726727732"
            )
          }
        >
          <MaterialCommunityIcons
            name="facebook"
            size={iconSize}
            color="blue"
          />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL("https://www.instagram.com/weels.usa/")
          }
        >
          <MaterialCommunityIcons
            name="instagram"
            size={iconSize}
            color="#E4405F"
          />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://www.tiktok.com/@weels045")}
        >
          <MaterialIcons name="tiktok" size={iconSize} color="black" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL("https://www.youtube.com/@weels-usa-w2w")
          }
        >
          <MaterialCommunityIcons name="youtube" size={iconSize} color="red" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://x.com/weels_usa")}
        >
          <FontAwesome6 name="square-x-twitter" size={iconSize} color="black" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://www.pinterest.com/weels734")}
        >
          <MaterialCommunityIcons
            name="pinterest"
            size={iconSize}
            color="red"
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#f9f9f9", // Slightly different background
    paddingVertical: 12,
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  iconButton: {
    padding: 8,
  },
});
