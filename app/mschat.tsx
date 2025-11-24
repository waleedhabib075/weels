import React, { useMemo } from "react";
import {
  Dimensions,
  Platform,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { WebView } from "react-native-webview";
import BackButton from "./components/BackButton";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export const options = { headerShown: false };

export default function MSChatScreen() {
  const router = useRouter();

  const chatUrl = useMemo(() => {
    const baseUrl =
      "https://customerconnect.teams.usercontent.microsoft/customer-service-chatbot";
    const userId = `weels-${Date.now()}`;
    const displayName = "Customer Mobile User";

    const params = new URLSearchParams({
      environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b",
      displayName,
      userId,
      conversationTitle: displayName,
      context: JSON.stringify({
        source: "weels-mobile",
        platform: Platform.OS,
        timestamp: new Date().toISOString(),
        screenWidth,
        screenHeight,
      }),
    });

    return `${baseUrl}?${params.toString()}`;
  }, []);

  const injectedJS = `
    (function() {
      try {
        // Set proper viewport for mobile fitting
        var meta = document.querySelector('meta[name="viewport"]');
        if (meta) {
          meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
        } else {
          meta = document.createElement('meta');
          meta.name = 'viewport';
          meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
          document.head.appendChild(meta);
        }

        // Adjust body and html for better mobile fitting
        document.documentElement.style.height = '100%';
        document.documentElement.style.width = '100%';
        document.documentElement.style.overflow = 'hidden';
        document.documentElement.style.margin = '0';
        document.documentElement.style.padding = '0';
        
        document.body.style.height = '100vh';
        document.body.style.width = '100vw';
        document.body.style.margin = '0';
        document.body.style.padding = '0';
        document.body.style.overflow = 'hidden';
        document.body.style.boxSizing = 'border-box';
        document.body.style.position = 'relative';

        // Prevent any horizontal scrolling
        document.body.style.overflowX = 'hidden';
        document.documentElement.style.overflowX = 'hidden';

        // Apply box-sizing to all elements
        var style = document.createElement('style');
        style.textContent = '*, *::before, *::after { box-sizing: border-box !important; }';
        document.head.appendChild(style);

        // Wait for DOM to be ready and adjust chat container
        setTimeout(function() {
          try {
            // Find main chat container and adjust it
            var chatContainer = document.querySelector('[role="main"], .chat-container, .ms-chat-container, .conversation-container, [data-testid="chat-container"]');
            if (!chatContainer) {
              // Try to find any large container that might be the chat
              var containers = document.querySelectorAll('div');
              for (var i = 0; i < containers.length; i++) {
                var container = containers[i];
                if (container.offsetHeight > 200 && container.offsetWidth > 200) {
                  chatContainer = container;
                  break;
                }
              }
            }

            if (chatContainer) {
              chatContainer.style.height = '100vh';
              chatContainer.style.maxHeight = '100vh';
              chatContainer.style.width = '100vw';
              chatContainer.style.maxWidth = '100vw';
              chatContainer.style.overflow = 'hidden';
              chatContainer.style.display = 'flex';
              chatContainer.style.flexDirection = 'column';
              chatContainer.style.position = 'relative';
            }

            // Find and adjust message area
            var messageArea = document.querySelector('[role="log"], .messages-container, .chat-messages');
            if (messageArea) {
              messageArea.style.flex = '1';
              messageArea.style.overflowY = 'auto';
              messageArea.style.overflowX = 'hidden';
              messageArea.style.maxHeight = 'calc(100vh - 80px)'; // Leave space for input
            }

            // Adjust input area to stay at bottom and fit properly
            var inputArea = document.querySelector('input, textarea, [contenteditable="true"]');
            if (inputArea) {
              var inputContainer = inputArea.closest('div, form');
              if (inputContainer) {
                inputContainer.style.position = 'sticky';
                inputContainer.style.bottom = '0';
                inputContainer.style.left = '0';
                inputContainer.style.right = '0';
                inputContainer.style.width = '100%';
                inputContainer.style.maxWidth = '100%';
                inputContainer.style.zIndex = '1000';
                inputContainer.style.backgroundColor = '#fff';
                inputContainer.style.borderTop = '1px solid #e0e0e0';
                inputContainer.style.padding = '10px';
                inputContainer.style.boxSizing = 'border-box';
              }

              // Make input responsive
              inputArea.style.width = '100%';
              inputArea.style.maxWidth = '100%';
              inputArea.style.boxSizing = 'border-box';
            }

            // Remove any elements that might cause horizontal overflow
            var allElements = document.querySelectorAll('*');
            for (var i = 0; i < allElements.length; i++) {
              var element = allElements[i];
              if (element.scrollWidth > element.clientWidth && element.clientWidth > 0) {
                element.style.overflowX = 'hidden';
                element.style.wordWrap = 'break-word';
                element.style.wordBreak = 'break-word';
              }
            }

            // Ensure no element exceeds viewport width
            var wideElements = document.querySelectorAll('*');
            for (var i = 0; i < wideElements.length; i++) {
              var element = wideElements[i];
              if (element.offsetWidth > window.innerWidth) {
                element.style.maxWidth = '100vw';
                element.style.width = '100%';
                element.style.boxSizing = 'border-box';
              }
            }

          } catch (e) {
            console.log('Chat adjustment error:', e);
          }
        }, 1500);

        // Additional adjustment after longer delay for dynamic content
        setTimeout(function() {
          try {
            // Final adjustment for any dynamically loaded content
            document.body.style.overflowX = 'hidden';
            document.documentElement.style.overflowX = 'hidden';
            
            // Scroll to top to ensure proper positioning
            window.scrollTo(0, 0);
          } catch (e) {
            console.log('Final adjustment error:', e);
          }
        }, 3000);

      } catch (e) {
        console.log('Viewport setup error:', e);
      }
    })();
    true; // note: required for iOS
  `;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.chatContainer}>
        <WebView
          source={{ uri: chatUrl }}
          style={styles.webview}
          startInLoadingState
          injectedJavaScript={injectedJS}
          allowsBackForwardNavigationGestures={Platform.OS === "ios"}
          originWhitelist={["*"]}
          scalesPageToFit={false}
          scrollEnabled={false}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="never"
          automaticallyAdjustContentInsets={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          mixedContentMode="compatibility"
        />
      </View>

      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.back()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  chatContainer: {
    width: "100%",
    height: "100%",
    maxWidth: 400,
    maxHeight: 600,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  webview: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});
