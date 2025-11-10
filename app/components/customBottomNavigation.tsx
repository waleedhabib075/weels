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
const NAVIGATION_BAR_WIDTH = Math.min(screenWidth * 0.98, 500);
const NAVIGATION_BAR_MARGIN = (screenWidth - NAVIGATION_BAR_WIDTH) / 2;
const HIGHLIGHT_COLOR = "#11ac3f";

type NavItem = {
  name: string;
  icon: string; // Matches IconSymbolName
  route: string;
};

const navItems: NavItem[] = [
  { name: "Home", icon: "home", route: "/home" },
  { name: "Car Search", icon: "search", route: "/carsearch" },
  { name: "My Cars", icon: "car.fill", route: "/mycar" },
  {
    name: "Subscribe",
    icon: "notifications-outline",
    route: "/subscriptionspage",
  },
  { name: "Blog", icon: "blog", route: "/blogpage" },
  { name: "Forum", icon: "forum", route: "/forumpage" },
  { name: "Support", icon: "chatbubble-ellipses", route: "/help" },
];

const CustomBottomNavigation = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showListener = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });
    const hideListener = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });
    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  const shouldHideNavigation = ["/login", "/signup", "/questionaire"].includes(
    pathname
  );

  if (
    shouldHideNavigation ||
    (Platform.OS === "android" && isKeyboardVisible)
  ) {
    return null;
  }

  const handleNavigation = (route: string) => {
    router.push(route as any);
  };

  const isRouteActive = (route: string) => {
    return pathname.includes(route);
  };

  return (
    <View style={styles.container}>
      <View style={styles.navigationBar}>
        <View style={styles.iconsContainer}>
          {navItems.map((item, index) => {
            const isActive = isRouteActive(item.route);
            return (
              <TouchableOpacity
                key={index}
                style={styles.iconButton}
                onPress={() => handleNavigation(item.route)}
              >
                <IconSymbol
                  size={24}
                  name={item.icon}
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999,
    width: NAVIGATION_BAR_WIDTH,
    alignSelf: "center",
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
    justifyContent: "center",
    flex: 1,
    paddingVertical: 4,
    minWidth: 36,
    maxWidth: 70,
  },
  iconText: {
    color: "#555555",
    fontSize: 9,
    marginTop: 2,
    textAlign: "center",
    includeFontPadding: false,
  },
});

export default CustomBottomNavigation;
