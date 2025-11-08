"use client";

import { getFontStyle } from "@/utils/fontHelper";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";
import { createThemedStyles, useTheme } from "../../../hooks/useTheme";
import BackButton from "../../components/BackButton";

const ForumScreen: React.FC = () => {
  const router = useRouter();
  const [nocache, setNocache] = useState<number>(Date.now());
  const { theme } = useTheme();
  const styles = useStyles();

  useFocusEffect(
    useCallback(() => {
      setNocache(Date.now());
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.back()}
      />

      {/* Forum Content */}
      <WebView
        source={{ uri: `https://discourse.weels.ai/?nocache=${nocache}` }}
        style={styles.webview}
        nestedScrollEnabled
        scrollEnabled
      />
    </View>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "white",
      paddingTop: Platform.OS === "ios" ? 100 : 90,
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

export default ForumScreen;

