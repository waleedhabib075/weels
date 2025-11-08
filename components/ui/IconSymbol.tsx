// This file is a fallback for using MaterialIcons on Android and web.

import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import React from "react";
import { OpaqueColorValue, StyleProp, ViewStyle } from "react-native";

// Add your SFSymbol to MaterialIcons mappings here.
const MAPPING = {
  home: "home",
  "house.fill": "home",
  car: "directions-car",
  "car.fill": "directions-car",
  magnifyingglass: "search",
  search: "search",
  "person.fill": "person",
  person: "person",
  chat: "chat", // mapped to MaterialIcons' "help"
  blog: "library-books", // maps to blog-style icon
  article: "article", // fallback
  forum: "forum", // forum icon
  // "chatbubbles": "forum", // alternative forum icon name
  "local-offer": "local-offer",
  "car-wrench": "car-repair", // updated if using Material
} as Partial<
  Record<
    import("expo-symbols").SymbolViewProps["name"],
    React.ComponentProps<typeof MaterialIcons>["name"]
  >
>;

export type IconSymbolName = keyof typeof MAPPING | string; // Allow string for dev safety

/**
 * An icon component that uses native SFSymbols on iOS, and MaterialIcons on Android and web. This ensures a consistent look across platforms, and optimal resource usage.
 *
 * Icon `name`s are based on SFSymbols and require manual mapping to MaterialIcons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  // Ensure fallback logic handles unknown mappings correctly
  let iconName = MAPPING[name as keyof typeof MAPPING] || undefined;
  // Use MaterialCommunityIcons for `car-wrench`
  if (!iconName && name === "car-wrench") {
    return (
      <MaterialCommunityIcons color={color} size={size} name="car-wrench" />
    );
  }
  if (!iconName && (name === "house.fill" || name === "wrench.fill")) {
    iconName = name === "house.fill" ? "home" : "build";
  }
  if (
    !iconName &&
    (name === "chatbubble-ellipses" || name === "chat" || name === "bubble")
  ) {
    return (
      <Ionicons
        name="chatbubble-ellipses"
        size={size}
        color={color as string}
        style={style as any}
      />
    );
  }

  if (!iconName && name === "notifications-outline") {
    return (
      <Ionicons
        name="notifications-outline"
        size={size}
        color={color as string}
        style={style as any}
      />
    );
  }

  if (!iconName) {
    iconName = "directions-car"; // Default to car icon for unknowns
  }
  return <MaterialIcons color={color} size={size} name={iconName as any} />;
}
