"use client";

import { IconSymbol } from "@/components/ui/IconSymbol";
import { usePathname, useRouter, type Route } from "expo-router";
import React from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function FooterNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = Dimensions.get("window");
  const isSmall = width < 400;
  // Only consider desktop for screens 1024px and above
  const isDesktop = width >= 1024;

  // Don't show footer navigation on desktop
  if (isDesktop) {
    return null;
  }

  // const routes: { path: Route; icon: string; label: string }[] = [
  //   { path: "/home", icon: "home", label: "Home" },
  //   { path: "/carsearch", icon: "search", label: "Car Search" },
  //   { path: "/mycar", icon: "car.fill", label: "My Cars" },
  //   {
  //     path: "/subscriptionspage",
  //     icon: "notifications-outline",
  //     label: "Subscribe",
  //   },
  //   { path: "/blogpage", icon: "blog", label: "Blog" },
  //   { path: "/help", icon: "chatbubble-ellipses", label: "Support" },
  // ];

  const routes: { path: Route; icon: string; label: string }[] = [
    { path: "/", icon: "home", label: "Home" },
    { path: "/blog", icon: "article", label: "Blog" },
    { path: "/forum", icon: "forum", label: "Forum" },
    { path: "/search", icon: "search", label: "Search" },
    { path: "/support", icon: "chatbubble-ellipses", label: "Support" },
  ];
  const navigate = (path: Route) => {
    if (Platform.OS === "web") {
      router.replace(path);
    } else {
      router.push(path);
    }
  };

  return (
    <View style={styles.footer}>
      {/* Breadcrumb Nav */}
      <View style={styles.navRow}>
        {routes.map(({ path, icon, label }, index) => (
          <React.Fragment key={path}>
            <Pressable
              onPress={() => navigate(path)}
              style={styles.footerItem}
              accessibilityRole="button"
            >
              <IconSymbol
                name={icon as any}
                size={isSmall ? 22 : 24}
                color={pathname === path ? "#11ac3f" : "#555555"}
              />
              <Text
                style={[
                  styles.footerText,
                  {
                    color: pathname === path ? "#11ac3f" : "#555555",
                    fontSize: isSmall ? 9 : 10,
                    fontWeight: pathname === path ? "600" : "normal",
                  },
                ]}
              >
                {label}
              </Text>
            </Pressable>
            {index < routes.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute", // Make the footer fixed
    bottom: 0, // Stick to the bottom of the screen
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  navRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  footerItem: {
    alignItems: "center",
    paddingHorizontal: 6,
  },
  footerText: {
    marginTop: 2,
    fontSize: 9,
    color: "#555555",
    textAlign: "center",
    includeFontPadding: false,
  },
  divider: {
    width: 1,
    height: 2,
    backgroundColor: "#d1d5db",
    marginHorizontal: 6,
  },
});
