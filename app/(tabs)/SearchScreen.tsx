import React, { useState } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";

const SearchScreen = () => {
  const [nocache] = useState(Date.now());

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.webviewWrapper}>
        <WebView
          source={{ uri: `https://micarbuddy.com/search/?nocache=${nocache}` }}
          style={styles.webview}
          scrollEnabled={true}
          nestedScrollEnabled={true}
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
    marginTop: 36,
  },
  webviewWrapper: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
});
