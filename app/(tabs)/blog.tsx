"use client";

import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useCallback } from "react";
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import WebView from "react-native-webview";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import { useFocusEffect } from "@react-navigation/native";

const BlogScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = useStyles();

    // State to force WebView reload by changing the URI
  const [nocache, setNocache] = useState(Date.now());

    // Refresh the nocache value when the screen is focused to prevent caching issues
  useFocusEffect(
    useCallback(() => {
      setNocache(Date.now());
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.headerText}>Blog</Text>
        <Ionicons name={"open-outline"} size={24} color={theme.colors.text.primary} />
      </View>
      <View style={styles.webviewContainer}>
        <WebView
          source={{ uri: `https://micarbuddy.com/?nocache=${nocache}` }}
          style={styles.webview}
        />
      </View>
    </SafeAreaView>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: Platform.OS === "android" ? 40 : 10,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },
    headerText: {
      fontSize: theme.typography.fontSize.xl,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
    },
    webviewContainer: {
      flex: 1,
    },
    webview: {
      width: "100%",
      height: "100%",
    },
  })
);

export default BlogScreen;
