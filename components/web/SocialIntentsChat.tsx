import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  TouchableOpacity, 
  Text, 
  ViewStyle, 
  TextStyle,
  Platform,
  Linking
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { WebView } from 'react-native-webview';

type ChatState = 'closed' | 'opening' | 'open' | 'error';

const SocialIntentsChat: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>('closed');
  const [chatUrl, setChatUrl] = useState('https://chat.socialintents.com/c/chat-1753101787405');
  const [iframeKey, setIframeKey] = useState(0);

  // Add a timestamp to the chat URL to prevent caching issues
  useEffect(() => {
    const timestamp = new Date().getTime();
    setChatUrl(`https://chat.socialintents.com/c/chat-1753101787405?t=${timestamp}`);
  }, []);

  const toggleChat = () => {
    if (chatState === 'closed') {
      setChatState('opening');
      // Add a small delay to ensure the iframe has time to load
      setTimeout(() => setChatState('open'), 100);
    } else {
      setChatState('closed');
      // Force iframe reload when reopening to ensure fresh session
      setIframeKey(prev => prev + 1);
    }
  };

  const openInBrowser = () => {
    WebBrowser.openBrowserAsync(chatUrl);
  };

  // If chat is closed, show just the chat icon
  if (chatState === 'closed') {
    return (
      <TouchableOpacity 
        style={styles.chatIconContainer}
        onPress={toggleChat}
        activeOpacity={0.8}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="white" />
      </TouchableOpacity>
    );
  }

  // Show loading state while chat is opening
  if (chatState === 'opening') {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text>Loading chat...</Text>
      </View>
    );
  }

  // If chat is open, show the full chat interface
  return (
    <View style={styles.container}>
      <View style={styles.chatHeader}>
        <Text style={styles.chatTitle}>Live Chat Support</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={openInBrowser} style={styles.headerButton}>
            <Ionicons name="open-outline" size={20} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleChat} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>
      {Platform.OS === 'web' ? (
        <iframe 
          key={iframeKey}
          src={chatUrl}
          style={styles.iframe as any}
          title="Live Chat Support"
          allow="microphone; camera; geolocation;"
          frameBorder="0"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      ) : (
        <View style={styles.webViewContainer}>
          <WebView
            key={iframeKey}
            source={{ uri: chatUrl }}
            style={styles.webView}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.loadingContainer}>
                <Text>Loading chat...</Text>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

// Define styles with proper TypeScript types
const styles = StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      width: 350,
      height: 550,
      backgroundColor: 'white',
      borderRadius: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 3.84,
      elevation: 5,
      overflow: 'hidden',
      zIndex: 1000,
    },
    loadingContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
    chatHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 12,
      backgroundColor: '#f8f8f8',
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerButton: {
      padding: 4,
      marginRight: 8,
    },
    chatTitle: {
      fontWeight: '600',
      fontSize: 16,
      color: '#333',
    },
    closeButton: {
      padding: 4,
    },
    chatIconContainer: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: '#007AFF',
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      zIndex: 1000,
    },
    iframe: {
      width: '100%',
      height: '100%',
      borderWidth: 0,
      flex: 1,
      border: 'none'
    } as ViewStyle,
    webViewContainer: {
      flex: 1,
      overflow: 'hidden',
    } as ViewStyle,
    webView: {
      flex: 1,
    } as ViewStyle,
  });
  
export default SocialIntentsChat;
