"use client";

import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useCallback } from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import WebView from "react-native-webview";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";

const BlogScreen: React.FC = () => {
  const router = useRouter();
  const [nocache, setNocache] = useState<number>(Date.now());
  const { theme } = useTheme();
  const styles = useStyles();

  useFocusEffect(
    useCallback(() => {
      setNocache(Date.now());
    }, [])
  );

  const goToSearch = () => {
    router.push("/(tabs)/SearchScreen"); // Make sure SearchScreen is registered in your stack
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Blog</Text>
        <TouchableOpacity onPress={goToSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search Articles</Text>
          <Ionicons name="arrow-forward" size={18} color="white" />
        </TouchableOpacity>
      </View>

      {/* Blog Content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Latest Articles</Text>
          <View style={styles.webviewContainer}>
            <WebView
              source={{ uri: `https://micarbuddy.com/?nocache=${nocache}` }}
              style={styles.webview}
              nestedScrollEnabled
              scrollEnabled
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: Platform.OS === "android" ? 40 : 16,
      paddingBottom: 12,
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },
    headerTitle: {
      fontSize: theme.typography.fontSize.xxl,
      ...getFontStyle("Montserrat", "700"),
      color: theme.colors.primary,
    },
    searchButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.primary,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
    },
    searchButtonText: {
      color: "white",
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.sm,
      marginRight: 6,
    },
    contentContainer: {
      padding: 16,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      overflow: "hidden",
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    sectionTitle: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      padding: 16,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surfaceVariant,
    },
    webviewContainer: {
      height: 500,
      width: "100%",
    },
    webview: {
      flex: 1,
      backgroundColor: "transparent",
    },
  })
);

export default BlogScreen;
