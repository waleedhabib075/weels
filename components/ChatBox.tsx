import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Bubble,
  GiftedChat,
  IMessage,
  InputToolbar,
  Send,
} from "react-native-gifted-chat";
import { getSupabaseClient } from "../config/supabase";
import { socialIntents } from "../utils/socialIntents";

type ChatBoxProps = {
  visible: boolean;
  onClose: () => void;
};

const ChatBox = ({ visible, onClose }: ChatBoxProps) => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [userId] = useState<string>(
    "user-" + Math.random().toString(36).substr(2, 9)
  );
  const supportUserId = "support-user";
  const [inputText, setInputText] = useState("");

  // Initialize Social Intents on component mount (web only)
  useEffect(() => {
    if (Platform.OS === "web") {
      socialIntents.initialize();
    }
  }, []);

  // Load messages from Supabase
  useEffect(() => {
    const loadMessages = async () => {
      const supabase = getSupabaseClient();
      console.log("Loading messages from Supabase...");

      // Initial load of messages
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error loading messages:", error);
        return;
      }

      console.log("Fetched messages:", data);

      if (data && data.length > 0) {
        const formattedMessages = data.map((msg) => {
          const message = {
            _id: msg.id,
            text: msg.text,
            createdAt: new Date(msg.created_at),
            user: {
              _id: msg.user_id,
              name: msg.user_id === supportUserId ? "Support" : "You",
              avatar: "https://placeimg.com/140/140/any",
            },
          };
          console.log("Formatted message:", message);
          return message;
        });
        console.log("Setting messages:", formattedMessages);
        setMessages(formattedMessages);
      } else {
        console.log("No messages found in the database");
      }

      // Set up real-time subscription
      const subscription = supabase
        .channel("chat_messages")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "chat_messages" },
          (payload) => {
            const newMessage = payload.new;
            const formattedMessage = {
              _id: newMessage.id,
              text: newMessage.text,
              createdAt: new Date(newMessage.created_at),
              user: {
                _id: newMessage.user_id,
                name: newMessage.user_id === supportUserId ? "Support" : "You",
                avatar: "https://placeimg.com/140/140/any",
              },
            };
            setMessages((previousMessages) =>
              GiftedChat.append(previousMessages, [formattedMessage])
            );
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    };

    loadMessages();
  }, []);

  const onSend = useCallback(
    async (newMessages: IMessage[] = []) => {
      if (newMessages.length === 0) return;

      console.log("Sending new message:", newMessages[0]);

      // Optimistically add the message to the UI
      const tempId = Date.now();
      const userMessage = {
        ...newMessages[0],
        _id: tempId,
        user: {
          _id: userId,
          name: "You",
          avatar: "https://placeimg.com/140/140/any",
        },
      };

      // Send message to Social Intents (web only)
      if (Platform.OS === "web" && newMessages[0].text) {
        socialIntents.sendMessage(
          newMessages[0].text,
          userId,
          "You" // User name
        );
      }

      setMessages((previousMessages) =>
        GiftedChat.append(previousMessages, [userMessage])
      );

      const supabase = getSupabaseClient();
      const message = newMessages[0];

      try {
        // Save user message to Supabase
        const { data, error } = await supabase
          .from("chat_messages")
          .insert([
            {
              text: message.text,
              user_id: userId,
              created_at: new Date().toISOString(),
            },
          ])
          .select();

        if (error) throw error;

        console.log("Message saved to Supabase:", data);

        // Simulate support response after a short delay
        setIsTyping(true);
        setTimeout(async () => {
          try {
            const responseMessage = {
              text: "Thank you for your message! Our support team will get back to you soon.",
              user_id: supportUserId,
              created_at: new Date().toISOString(),
            };

            const { data: responseData, error: responseError } = await supabase
              .from("chat_messages")
              .insert([responseMessage])
              .select();

            if (responseError) throw responseError;

            console.log("Support response saved to Supabase:", responseData);
          } catch (err) {
            console.error("Error saving support response:", err);
          } finally {
            setIsTyping(false);
          }
        }, 1500);
      } catch (err) {
        console.error("Error saving message:", err);
        // Remove the optimistic update if there was an error
        setMessages((previousMessages) =>
          previousMessages.filter((msg) => msg._id !== tempId)
        );
      }
    },
    [userId]
  );

  if (!visible) return null;

  const renderInputToolbar = (props: any) => (
    <View style={styles.inputToolbarContainer}>
      <View style={styles.inputIconsContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="insert-emoticon" size={24} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={24}
            color="#666"
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="camera-alt" size={24} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons name="mic" size={24} color="#666" />
        </TouchableOpacity>
      </View>
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        primaryStyle={styles.inputPrimary}
      />
    </View>
  );

  const renderSend = (props: any) => (
    <Send
      {...props}
      containerStyle={styles.sendContainer}
      disabled={!inputText.trim()}
    >
      <View
        style={[
          styles.sendButton,
          !inputText.trim() && styles.sendButtonDisabled,
        ]}
      >
        <FontAwesome5 name="telegram-plane" size={20} color="#fff" />
      </View>
    </Send>
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.chatContainer}>
          <View style={styles.chatHeader}>
            <View style={styles.chatHeaderContent}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={24} color="#fff" />
              </View>
              <View>
                <Text style={styles.chatTitle}>Support Team</Text>
                <Text style={styles.chatStatus}>
                  <View style={styles.statusIndicator} />
                  Online
                </Text>
              </View>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.headerIconButton}>
                <Ionicons name="search" size={20} color="#666" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.headerIconButton}
                onPress={onClose}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.chatContent}>
            <GiftedChat
              messages={messages}
              onSend={(messages) => onSend(messages as IMessage[])}
              user={{
                _id: userId,
                name: "You",
              }}
              isTyping={isTyping}
              placeholder="Type a message..."
              alwaysShowSend
              showUserAvatar
              renderUsernameOnMessage
              scrollToBottomComponent={() => (
                <View style={styles.scrollToBottomContainer}>
                  <Ionicons name="chevron-down" size={20} color="#0f9336" />
                </View>
              )}
              timeTextStyle={{
                left: { color: "#777", fontSize: 10 },
                right: { color: "rgba(255, 255, 255, 0.7)", fontSize: 10 },
              }}
              dateFormat="MMM D, YYYY"
              timeFormat="h:mm A"
              renderInputToolbar={renderInputToolbar}
              renderSend={renderSend}
              renderBubble={(props) => (
                <Bubble
                  {...props}
                  wrapperStyle={{
                    left: styles.bubbleLeft,
                    right: styles.bubbleRight,
                  }}
                  textStyle={{
                    left: styles.leftText,
                    right: styles.rightText,
                  }}
                />
              )}
              onInputTextChanged={(text) => setInputText(text)}
              textInputProps={{
                style: styles.messageInput,
                placeholderTextColor: "#999",
                multiline: true,
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end" as const,
    alignItems: "flex-end" as const,
    padding: 0,
  },
  chatContent: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  chatButtonContainer: {
    position: "fixed" as const,
    bottom: 30,
    right: 30,
    zIndex: 1000,
    elevation: 50, // For Android
  },
  chatContainer: {
    width: 380,
    height: 600,
    maxHeight: "90%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  chatHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#0f9336",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIconButton: {
    padding: 8,
    marginLeft: 8,
  },
  chatTitle: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  chatStatus: {
    color: "#666",
    fontSize: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
    marginRight: 4,
  },
  closeButton: {
    padding: 5,
  },
  inputToolbarContainer: {
    backgroundColor: "#fff",
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  inputIconsContainer: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  iconButton: {
    padding: 8,
    marginRight: 8,
  },
  inputToolbar: {
    backgroundColor: "transparent",
    padding: 0,
    margin: 0,
    borderTopWidth: 0,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  composerContainer: {
    flex: 1,
    marginRight: 8,
  },

  inputPrimary: {
    minHeight: 40,
    maxHeight: 100,
    fontSize: 16,
    lineHeight: 20,
  },
  sendButtonContainer: {
    justifyContent: "flex-end",
    paddingBottom: 4,
  },
  sendButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f9336",
    borderRadius: 20,
    width: 36,
    height: 36,
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: "#ccc",
  },
  inputText: {
    color: "#000",
    fontSize: 16,
  },
  scrollToBottomContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 10,
  },
  messageInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    marginRight: 8,
    fontSize: 15,
    color: "#333",
    maxHeight: 120,
  },
  bubbleLeft: {
    backgroundColor: "#f0f0f0",
    marginRight: 50,
    marginLeft: 10,
    borderRadius: 15,
    borderBottomLeftRadius: 5,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bubbleRight: {
    backgroundColor: "#0f9336",
    marginLeft: 50,
    marginRight: 10,
    borderRadius: 15,
    borderBottomRightRadius: 5,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  leftText: {
    color: "#333",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "left",
  },
  rightText: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "left",
  },

  sendContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginRight: 10,
  },
});

export default ChatBox;
