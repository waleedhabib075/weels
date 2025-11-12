"use client";
import {
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { usePathname, useRouter } from "expo-router";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowDimensions();

  const isVerySmall = width < 350;
  const isSmall = width < 400;
  const isMedium = width < 768;
  const isDesktop = width >= 1024;

  // Adjust sizes based on screen width
  const logoWidth = isVerySmall
    ? 70
    : isSmall
      ? 80
      : isMedium
        ? 90
        : isDesktop
          ? 100
          : 90;
  const logoHeight = isVerySmall
    ? 70
    : isSmall
      ? 80
      : isMedium
        ? 90
        : isDesktop
          ? 100
          : 90;

  const fontSize = isVerySmall
    ? 6
    : isSmall
      ? 7
      : isMedium
        ? 10
        : isDesktop
          ? 14
          : 12;
  const buttonMinWidth = isVerySmall
    ? 80
    : isSmall
      ? 100
      : isMedium
        ? 120
        : isDesktop
          ? 200
          : 180;
  const buttonPadding = isVerySmall
    ? { paddingVertical: 2, paddingHorizontal: 4 }
    : isSmall
      ? { paddingVertical: 3, paddingHorizontal: 6 }
      : isMedium
        ? { paddingVertical: 4, paddingHorizontal: 8 }
        : isDesktop
          ? { paddingVertical: 8, paddingHorizontal: 14 }
          : { paddingVertical: 6, paddingHorizontal: 10 };

  const navigateHome = () => {
    if (Platform.OS === "web") {
      router.replace("/");
    } else {
      router.push("/");
    }
  };

  const scrollToMailingList = async () => {
    if (pathname !== "/") {
      try {
        // If not on home page, navigate to home first
        await router.replace("/");
        // Small delay to ensure the page has loaded
        setTimeout(() => {
          if (Platform.OS === "web") {
            window.location.hash = "#mailingList";
            // Smooth scroll to the element
            const element = document.getElementById("mailingList");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          } else {
            router.push("/#mailingList");
          }
        }, 100);
      } catch (error) {
        console.error("Error navigating to home page:", error);
      }
    } else {
      // Already on home page, just scroll to the section
      if (Platform.OS === "web") {
        window.location.hash = "#mailingList";
        const element = document.getElementById("mailingList");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push("/#mailingList");
      }
    }
  };

  // For non-desktop screens (mobile and tablet), return the original simple header
  if (!isDesktop) {
    return (
      <View style={styles.headerRow}>
        <View style={[styles.sideContainer, { maxWidth: logoWidth + 10 }]}>
          <Pressable onPress={navigateHome}>
            <Image
              source={require("../assets/images/weels_official.png")}
              style={{
                width: logoWidth,
                height: logoHeight,
                resizeMode: "contain",
              }}
            />
          </Pressable>
        </View>
        <View style={styles.centerContainer}>
          <Pressable
            style={[
              styles.earlyAccessButton,
              buttonPadding,
              { minWidth: buttonMinWidth },
            ]}
            onPress={scrollToMailingList}
          >
            <Text style={[styles.earlyAccessText, { fontSize }]}>
              {isVerySmall
                ? "ACCESS"
                : isSmall
                  ? "APP ACCESS"
                  : "EARLY APP ACCESS"}
            </Text>
          </Pressable>
        </View>
        <View style={[styles.sideContainer, { maxWidth: logoWidth + 10 }]} />
      </View>
    );
  }
  // For desktop screens only
  return (
    <View style={styles.desktopHeader}>
      {/* Left section with logo */}
      <View style={styles.logoSection}>
        <Pressable onPress={navigateHome}>
          <Image
            source={require("../assets/images/weels_official.png")}
            style={{
              width: logoWidth,
              height: logoHeight,
              resizeMode: "contain",
            }}
          />
        </Pressable>
      </View>

      {/* Center section with navigation */}
      <View style={styles.navSection}>
        <Pressable
          style={[styles.navItem, pathname === "/" && styles.activeNavItem]}
          onPress={() => router.replace("/")}
        >
          <MaterialIcons
            name="home"
            size={24}
            color={pathname === "/" ? "#0f9336" : "#555555"}
          />
          <Text
            style={[styles.navText, pathname === "/" && styles.activeNavText]}
          >
            Home
          </Text>
        </Pressable>

        <Pressable
          style={[styles.navItem, pathname === "/blog" && styles.activeNavItem]}
          onPress={() => router.replace("/blog")}
        >
          <MaterialIcons
            name="article"
            size={24}
            color={pathname === "/blog" ? "#0f9336" : "#555555"}
          />
          <Text
            style={[
              styles.navText,
              pathname === "/blog" && styles.activeNavText,
            ]}
          >
            Blog
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.navItem,
            pathname === "/forum" && styles.activeNavItem,
          ]}
          onPress={() => router.replace("/forum")}
        >
          <MaterialIcons
            name="forum"
            size={24}
            color={pathname === "/forum" ? "#0f9336" : "#555555"}
          />
          <Text
            style={[
              styles.navText,
              pathname === "/forum" && styles.activeNavText,
            ]}
          >
            Forum
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.navItem,
            pathname === "/search" && styles.activeNavItem,
          ]}
          onPress={() => router.replace("/search")}
        >
          <MaterialIcons
            name="search"
            size={24}
            color={pathname === "/search" ? "#0f9336" : "#555555"}
          />
          <Text
            style={[
              styles.navText,
              pathname === "/search" && styles.activeNavText,
            ]}
          >
            Search
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.navItem,
            pathname === "/support" && styles.activeNavItem,
          ]}
          onPress={() => router.replace("/support")}
        >
          <Ionicons
            name="chatbubble-ellipses"
            size={24}
            color={pathname === "/support" ? "#0f9336" : "#555555"}
          />
          <Text
            style={[
              styles.navText,
              pathname === "/support" && styles.activeNavText,
            ]}
          >
            Support
          </Text>
        </Pressable>
      </View>

      {/* Center button */}
      <View style={styles.buttonSection}>
        <Pressable
          style={styles.earlyAccessButton}
          onPress={scrollToMailingList}
        >
          <Text style={styles.earlyAccessText}>EARLY APP ACCESS</Text>
        </Pressable>
      </View>

      {/* Right section with social icons */}
      <View style={styles.socialSection}>
        <Pressable
          style={styles.socialIcon}
          onPress={() =>
            router.push(
              "https://www.facebook.com/profile.php?id=61575726727732"
            )
          }
        >
          <FontAwesome name="facebook" size={24} color="blue" />
        </Pressable>
        <Pressable
          style={styles.socialIcon}
          onPress={() => router.push("https://www.instagram.com/weels.usa/")}
        >
          <FontAwesome name="instagram" size={24} color="#E4405F" />
        </Pressable>
        <Pressable
          style={styles.socialIcon}
          onPress={() => router.push("https://www.tiktok.com/@weels045")}
        >
          <FontAwesome5 name="tiktok" size={24} color="black" />
        </Pressable>
        <Pressable
          style={styles.socialIcon}
          onPress={() => router.push("https://www.youtube.com/@weels-usa-w2w")}
        >
          <MaterialCommunityIcons name="youtube" size={24} color="red" />
        </Pressable>
        <Pressable
          style={styles.socialIcon}
          onPress={() => router.push("https://x.com/weels_usa")}
        >
          <FontAwesome6 name="square-x-twitter" size={24} color="black" />
        </Pressable>
        <Pressable
          style={styles.socialIcon}
          onPress={() => router.push("https://www.pinterest.com/weels734")}
        >
          <MaterialCommunityIcons name="pinterest" size={24} color="red" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Mobile and tablet styles (original)
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 72,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6, // Reduced further for small screens
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
  },
  sideContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 0,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 0,
    paddingHorizontal: 2, // Reduced padding
  },

  // Desktop styles (new)
  desktopHeader: {
    flexDirection: "row",
    alignItems: "center",
    height: 72,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
    position: "relative",
  },
  logoSection: {
    width: 120,
    height: 72,
    justifyContent: "center",
    alignItems: "flex-start",
  },

  navSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-start", // Close to logo
    gap: 20,
    marginLeft: 20,
    flexShrink: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonSection: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -90 }],
    justifyContent: "center",
    alignItems: "center",
  },
  socialSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginLeft: "auto",
  },
  navItem: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 50,
  },
  activeNavItem: {
    backgroundColor: "rgba(17, 172, 63, 0.12)",
  },
  navText: {
    fontSize: 9,
    color: "#555555",
    marginTop: 2,
    textAlign: "center",
    includeFontPadding: false,
  },
  activeNavText: {
    color: "#0f9336",
    fontWeight: "600",
  },

  // Shared styles
  earlyAccessButton: {
    backgroundColor: "#dc2626",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    height: 36, // Reduced height for small screens
    elevation: 5,
  },
  earlyAccessText: {
    color: "white",
    fontWeight: "700",
    textTransform: "uppercase",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  socialIcon: {
    padding: 5,
  },
});
