import { Entypo, Feather, MaterialIcons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import { useEffect } from "react";
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function WebLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const navigation = useNavigation();
  const { width } = Dimensions.get("window");

  useEffect(() => {
    navigation.setOptions({
      headerShown: false, // This completely hides the default header
    });
  }, [navigation]);

  const navigate = (path: string) => {
    if (Platform.OS === "web") {
      window.location.href = path;
    } else {
      router.push(path as any);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/weels_official.png")}
            style={[
              styles.logo,
              width < 400 ? { width: 100, height: 40 } : {}, // Smaller on very small devices
            ]}
            resizeMode="contain"
            accessibilityLabel="Weels logo"
          />
        </View>

        <Pressable
          style={styles.earlyAccessButton}
          onPress={() => {
            if (window.location.pathname !== "/") {
              // If not on home page, navigate to home with hash
              window.location.href = "/#mailingList";
            } else {
              // If already on home page, just scroll to the section
              const element = document.getElementById("mailingList");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              } else {
                // If element not found, try again after a short delay
                setTimeout(() => {
                  const el = document.getElementById("mailingList");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }, 300);
              }
            }
          }}
        >
          <Text style={styles.earlyAccessText}>EARLY APP ACCESS</Text>
        </Pressable>
      </View>

      {/* Page content */}
      <View style={styles.content}>{children}</View>

      {/* Footer (Breadcrumbs) */}
      <View style={styles.footer}>
        <Pressable style={styles.footerItem} onPress={() => navigate("/")}>
          <MaterialIcons name="home" size={24} color="#047857" />
          <Text style={styles.footerText}>Home</Text>
        </Pressable>

        <Pressable
          style={styles.footerItem}
          onPress={() => navigate("/support")}
        >
          <MaterialIcons name="mail-outline" size={24} color="#1f2937" />
          <Text style={styles.footerText}>Support</Text>
        </Pressable>

        <Pressable style={styles.footerItem} onPress={() => navigate("/blogs")}>
          <Entypo name="news" size={24} color="#1f2937" />
          <Text style={styles.footerText}>Blogs</Text>
        </Pressable>

        <Pressable style={styles.footerItem} onPress={() => navigate("/forum")}>
          <MaterialIcons name="forum" size={24} color="#1f2937" />
          <Text style={styles.footerText}>Forum</Text>
        </Pressable>

        <Pressable
          style={styles.footerItem}
          onPress={() => navigate("/search")}
        >
          <Feather name="search" size={24} color="#1f2937" />
          <Text style={styles.footerText}>Search</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "space-between",
  },
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
    backgroundColor: "white",
    minHeight: 60,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  logo: {
    height: 48,
    width: 120,
    maxWidth: "100%",
  },
  earlyAccessButton: {
    backgroundColor: "#dc2626",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 16,
  },
  earlyAccessText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  footer: {
    position: "absolute", // Make the footer fixed
    bottom: 0, // Stick to the bottom of the screen
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "white",
    minHeight: 60,
  },
  footerItem: {
    alignItems: "center",
    paddingHorizontal: 8,
  },
  footerText: {
    fontSize: 12,
    marginTop: 4,
    color: "#1f2937",
  },
});
