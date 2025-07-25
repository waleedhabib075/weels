import { IconSymbol } from "@/components/ui/IconSymbol";
import { useColorScheme } from "@/hooks/useColorScheme";
import { usePathname, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const NAVIGATION_BAR_WIDTH = Math.min(screenWidth * 0.98, 500); // Slightly wider and with max width
const NAVIGATION_BAR_MARGIN = (screenWidth - NAVIGATION_BAR_WIDTH) / 2; // Center the navigation bar

// Highlight color for the selected icon
const HIGHLIGHT_COLOR = "#2C4EEE";

// Get the type from the component's props
type IconName = React.ComponentProps<typeof IconSymbol>["name"];

type NavItem = {
  name: string;
  icon: string; // We'll cast this when using it
  route: string;
};

// Update the `navItems` array to use the correct icon names
const navItems: NavItem[] = [
  { name: "Home", icon: "home", route: "/home" },
  // { name: "Deals", icon: "local-offer", route: "/deals" },
  { name: "Search", icon: "search", route: "/search" },
  { name: "My Car", icon: "directions-car", route: "/mycar" },
  { name: "Account", icon: "person", route: "/profile" },
  { name: "Blog", icon: "article", route: "/blog" },
  { name: "Help", icon: "questionmark", route: "/help" },
];

const CustomBottomNavigation = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // Handle keyboard visibility
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const shouldHideNavigation = ["/login", "/signup", "/questionaire"].includes(
    pathname
  );

  // Hide navigation when keyboard is visible on Android or if on a screen that should hide navigation
  if (
    shouldHideNavigation ||
    (Platform.OS === "android" && isKeyboardVisible)
  ) {
    return null;
  }

  // Define valid route types for your app
  type AppRoute =
    | "/"
    | "/home"
    // | "/deals"
    | "/search"
    | "/mycar"
    | "/profile"
    | "/blog"
    | "/help"
    | string;

  const handleNavigation = (route: AppRoute) => {
    router.push(route as any);
  };

  // Check if a route is currently active
  const isRouteActive = (route: string) => {
    return pathname.includes(route);
  };

  // Helper function to convert SF Symbols to Android-compatible names
  // Correct mappings for `home` and `car-wrench`
  const getIconName = (iosName: string): string => {
    if (iosName === "home") return "home";
    if (iosName === "car-wrench") return "car-wrench";
    if (iosName === "directions-car") return "directions-car";
    if (iosName === "person") return "person";
    if (iosName === "search") return "search";
    if (iosName === "blog") return "blog";
    if (iosName === "help") return "help";

    if (Platform.OS === "ios") return iosName;

    const iconMap: { [key: string]: string } = {
      "car.fill": "car",
      magnifyingglass: "search",
      "person.fill": "person",
      home: "home", // Correct mapping for Home
      repair: "car-wrench", // Correct mapping for Repair
      blog: "blog",
      help: "help",
    };

    return iconMap[iosName] || iosName;
  };

  return (
    <View style={styles.container}>
      <View style={styles.navigationBar}>
        <View style={styles.iconsContainer}>
          {navItems.map((item, index) => {
            const isActive = isRouteActive(item.route);
            const iconName = getIconName(item.icon);

            return (
              <TouchableOpacity
                key={index}
                style={styles.iconButton}
                onPress={() => handleNavigation(item.route)}
              >
                <IconSymbol
                  size={24}
                  name={iconName as IconName}
                  color={isActive ? HIGHLIGHT_COLOR : "#555555"}
                />
                <Text
                  style={[
                    styles.iconText,
                    isActive && { color: HIGHLIGHT_COLOR, fontWeight: "600" },
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 10,
    left: NAVIGATION_BAR_MARGIN,
    right: NAVIGATION_BAR_MARGIN,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999,
    width: NAVIGATION_BAR_WIDTH,
    alignSelf: 'center',
  },
  navigationBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 2,
    width: "100%",
  },
  iconsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 2,
  },
  iconButton: {
    alignItems: "center",
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 4,
    minWidth: 36,
    maxWidth: 70,
  },
  iconText: {
    color: "#555555",
    fontSize: 9,
    marginTop: 2,
    textAlign: 'center',
    includeFontPadding: false,
  },
  icon: {
    width: 20,
    height: 20,
    marginBottom: 1,
  },
});

export default CustomBottomNavigation;
