/**
 * @file EmbeddedChatbox.tsx
 * @description A reusable chat interface component that can be embedded in screens.
 * Supports sending/receiving messages, typing indicators, and basic chat functionality.
 * @version 1.0.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  StyleProp,
  ViewStyle,
  TextStyle,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Represents a single chat message
 * @interface Message
 * @property {number} id - Unique identifier for the message
 * @property {'bot'|'user'} sender - Who sent the message
 * @property {string} text - The message content
 * @property {string} time - Formatted time string when message was sent
 */
interface Message {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

/**
 * Props for the EmbeddedChatbox component
 * @interface ChatboxProps
 * @property {() => void} [onClose] - Callback when the chat is closed
 * @property {StyleProp<ViewStyle>} [style] - Additional styles for the container
 * @property {StyleProp<ViewStyle>} [headerStyle] - Styles for the chat header
 * @property {StyleProp<ViewStyle>} [messageContainerStyle] - Styles for the message container
 * @property {StyleProp<TextStyle>} [messageTextStyle] - Styles for message text
 * @property {string} [welcomeMessage] - Custom welcome message from the bot
 */
interface ChatboxProps {
  onClose?: () => void;
  style?: StyleProp<ViewStyle>;
  headerStyle?: StyleProp<ViewStyle>;
  messageContainerStyle?: StyleProp<ViewStyle>;
  messageTextStyle?: StyleProp<TextStyle>;
  welcomeMessage?: string;
}

/**
 * EmbeddedChatbox Component
 * 
 * A customizable chat interface that can be embedded in any screen.
 * Handles basic chat functionality including sending/receiving messages,
 * auto-scrolling to new messages, and keyboard handling.
 * 
 * @component
 * @param {ChatboxProps} props - Component properties
 * @returns {JSX.Element} Rendered chat interface
 * 
 * @example
 * // Basic usage
 * <EmbeddedChatbox />
 * 
 * @example
 * // With custom styles and close handler
 * <EmbeddedChatbox 
 *   onClose={() => console.log('Chat closed')}
 *   style={{ height: 400 }}
 *   welcomeMessage="Hello! How can I assist you today?"
 * />
 */
export default function EmbeddedChatbox({ 
  onClose, 
  style, 
  headerStyle,
  messageContainerStyle,
  messageTextStyle,
  welcomeMessage = 'Hey there 👋 Thanks for reaching out. How can we help?'
}: ChatboxProps) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Initialize with welcome message
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: welcomeMessage,
      time: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
    },
  ]);

  /**
   * Sends the current message and simulates a bot response
   * @private
   * @param {string} text - The message text to send
   */
  const handleSend = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: 'user',
        text: message,
        time: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');

      // Simulate bot response after 1 second
      setTimeout(() => {
        const botResponse: Message = {
          id: messages.length + 2,
          sender: 'bot',
          text: 'Thank you for your message. Our team will respond shortly.',
          time: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
          }),
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  /**
   * Renders a single chat message
   * @private
   * @param {Message} msg - The message to render
   * @returns {JSX.Element} Rendered message component
   */
  const renderMessage = (msg: Message) => {
    const isUser = msg.sender === 'user';
    return (
      <View key={msg.id} style={styles.messageWrapper}>
        <View style={styles.messageRow}>
          <View
            style={[
              styles.messageAvatar,
              isUser && styles.userAvatar,
            ]}
          >
            <Text style={styles.messageAvatarText}>
              {isUser ? 'U' : 'W'}
            </Text>
          </View>
          <View style={styles.messageContent}>
            <View style={styles.messageHeader}>
              <Text style={styles.messageSender}>
                {isUser ? 'You' : 'weels'}
              </Text>
              <Text style={styles.messageTime}>{msg.time}</Text>
            </View>
            <View style={styles.messageBubble}>
              <Text style={[styles.messageText, messageTextStyle]}>{msg.text}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>W</Text>
          </View>
          <Text style={styles.headerTitle}>weels</Text>
        </View>
        {onClose && (
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <Text style={styles.infoText}>
          This conversation will be monitored to ensure quality.
        </Text>
      </View>

      {/* Messages Area */}
      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((msg) => (
          <View key={msg.id} style={styles.messageWrapper}>
            <View style={styles.messageRow}>
              <View
                style={[
                  styles.messageAvatar,
                  msg.sender === 'user' && styles.userAvatar,
                ]}
              >
                <Text style={styles.messageAvatarText}>
                  {msg.sender === 'bot' ? 'W' : 'U'}
                </Text>
              </View>
              <View style={styles.messageContent}>
                <View style={styles.messageHeader}>
                  <Text style={styles.messageSender}>
                    {msg.sender === 'bot' ? 'weels' : 'You'}
                  </Text>
                  <Text style={styles.messageTime}>{msg.time}</Text>
                </View>
                <View style={styles.messageBubble}>
                  <Text style={styles.messageText}>{msg.text}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message"
          placeholderTextColor="#999"
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          onPress={handleSend}
          style={[
            styles.sendButton,
            !message.trim() && styles.sendButtonDisabled,
          ]}
          disabled={!message.trim()}
        >
          <Ionicons
            name="send"
            size={20}
            color={message.trim() ? '#fff' : '#ccc'}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

/**
 * StyleSheet for the EmbeddedChatbox component
 * @type {Object}
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0d9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  infoBanner: {
    backgroundColor: '#fff9e6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageWrapper: {
    marginBottom: 16,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0d9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userAvatar: {
    backgroundColor: '#2C4EEE',
  },
  messageAvatarText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  messageSender: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  messageTime: {
    fontSize: 12,
    color: '#999',
  },
  messageBubble: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0d9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#e0e0e0',
  },
});