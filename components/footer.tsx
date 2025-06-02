import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Footer() {
  // const socialLinks = [
  //   {
  //     name: "Facebook",
  //     icon: "facebook",
  //     url: "https://facebook.com",
  //     lib: "MaterialCommunityIcons",
  //   },
  //   {
  //     name: "Instagram",
  //     icon: "instagram",
  //     url: "https://instagram.com",
  //     lib: "MaterialCommunityIcons",
  //   },
  //   {
  //     name: "TikTok",
  //     icon: "tiktok",
  //     url: "https://www.tiktok.com",
  //     lib: "FontAwesome5",
  //   },
  //   {
  //     name: "YouTube",
  //     icon: "youtube",
  //     url: "https://youtube.com",
  //     lib: "MaterialCommunityIcons",
  //   },
  //   {
  //     name: "X",
  //     icon: "twitter",
  //     url: "https://twitter.com",
  //     lib: "MaterialCommunityIcons",
  //   }, // for X we can still use 'twitter' icon for now
  // ];

  const renderIcon = (icon: string, lib: string) => {
    if (lib === "FontAwesome5") {
      return <FontAwesome5 name={icon as any} size={24} color="#6b7280" />;
    } else {
      return (
        <MaterialCommunityIcons name={icon as any} size={24} color="#6b7280" />
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/weelzLogo.png")}
            style={styles.logoImage}
            accessibilityLabel="Weels logo"
          />
          <Text style={styles.logoText}>weels</Text>
        </View>

        {/* Social Links */}
        {/* <View style={styles.socialContainer}>
          {socialLinks.map(({ name, icon, url, lib }) => (
            <Pressable
              key={name}
              onPress={() => Linking.openURL(url)}
              style={styles.socialButton}
              accessibilityRole="button"
              accessibilityLabel={`Visit our ${name} page`}
            >
              {renderIcon(icon, lib)}
            </Pressable>
          ))}
        </View> */}

        {/* Copyright */}
        <Text style={styles.copyrightText}>
          © 2025 weels. All rights reserved.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 22,
    paddingHorizontal: 16, // added horizontal padding
  },
  contentContainer: {
    width: "100%", // full width
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  logoImage: {
    width: 36,
    height: 36,
    marginRight: 8,
    resizeMode: "contain", // ✅ ensures image scales without getting cut
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
    marginTop: 4,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
    gap: 24,
  },
  socialButton: {
    padding: 8,
  },
  copyrightText: {
    fontSize: 16,
    color: "#000",
    fontWeight: "bold",
  },
});
