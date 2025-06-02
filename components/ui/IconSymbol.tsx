// This file is a fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import React from "react";
import { OpaqueColorValue, StyleProp, ViewStyle } from "react-native";

// Add your SFSymbol to MaterialIcons mappings here.
const MAPPING = {
  // See MaterialIcons here: https://icons.expo.fyi
  // See SF Symbols in the SF Symbols app on Mac.
  "house.fill": "home",
  "car.fill": "directions-car",
  car: "directions-car", // fallback for plain 'car' too
  magnifyingglass: "search",
  "person.fill": "person",
  "directions-car": "directions-car",
  search: "search",
  person: "person",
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
  // Fallback: if mapping does not exist, always show a car icon for 'car.fill' or 'car', else show default icon
  let iconName = MAPPING[name as keyof typeof MAPPING] || undefined;
  if (!iconName && (name === "car.fill" || name === "car")) {
    iconName = "directions-car";
  }
  if (!iconName) {
    iconName = "directions-car"; // default to car icon for unknowns in Deals
  }
  return <MaterialIcons color={color} size={size} name={iconName as any} />;
}
