import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";
import BackButton from "../components/BackButton";

const SearchScreen = () => {
  const [nocache] = useState(Date.now());
  const navigation = useNavigation();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="top-right"
          onPress={() => {
            console.log("SearchScreen: Navigating to carsearch");
            router.replace("/carsearch");
          }}
        />
      </View>
      <View style={styles.webviewWrapper}>
        <WebView
          source={{ uri: `https://micarbuddy.com/search/?nocache=${nocache}` }}
          style={styles.webview}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          justifyContent="center"
          alignItems="center"
        />
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 36,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    padding: 8,
    marginRight: 10,
  },
  webviewWrapper: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
});
