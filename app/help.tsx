"use client";
import { usePathname } from 'expo-router';
import Layout from "@/components/layout";
import { useState } from "react";
import { getFontStyle } from "@/utils/fontHelper";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "../components/footer";
import { Ionicons } from '@expo/vector-icons';
import theme from "@/constants/theme";
import dynamic from 'next/dynamic';

// Import the MicrosoftChatbot component for web
import MicrosoftChatbot from '@/components/web/MicrosoftChatbot';
import WebChatWidget from '@/components/web/MicrosoftChatbot';

export const options = {
  headerShown: false,
};

// Get device dimensions
const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Adaptive scaling functions
const scaleFont = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 1.5);
  return Math.round(size * scale);
};

const scalePadding = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 2);
  return Math.round(size * scale);
};

export default function Help() {
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [faqItems, setFaqItems] = useState([
    {
      question: "How do I create an account?",
      answer: "You can create an account by clicking on the 'Sign Up' button on the home page and following the registration process.",
      isOpen: false
    },
    {
      question: "How do I search for cars?",
      answer: "Use the search bar at the top of the home page to search for cars by make, model, or keywords. You can also use filters to narrow down your search.",
      isOpen: false
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for your convenience.",
      isOpen: false
    },
    {
      question: "How can I contact customer support?",
      answer: "You can reach our customer support team 24/7 through the chat feature or by emailing support@weels.ai.",
      isOpen: false
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 7-day return policy for all vehicles. Please contact our support team to initiate a return.",
      isOpen: false
    }
  ]);

  const toggleFaq = (index: number) => {
    setFaqItems(faqItems.map((item, i) => ({
      ...item,
      isOpen: i === index ? !item.isOpen : false
    })));
  };

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <View style={styles.pageContainer}>
        <Layout>
          <View style={styles.helpContainer}>
            <Text style={styles.helpHeading}>HELP & SUPPORT</Text>
            
            <View style={styles.faqContainer}>
              <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
              {faqItems.map((item, index) => (
                <View key={index} style={styles.faqItem}>
                  <TouchableOpacity 
                    style={styles.faqQuestion} 
                    onPress={() => toggleFaq(index)}
                  >
                    <Text style={styles.faqQuestionText}>{item.question}</Text>
                    <Ionicons 
                      name={item.isOpen ? 'chevron-up' : 'chevron-down'} 
                      size={20} 
                      color="#2C4EEE" 
                    />
                  </TouchableOpacity>
                  {item.isOpen && (
                    <View style={styles.faqAnswer}>
                      <Text style={styles.faqAnswerText}>{item.answer}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.contactBox}>
              <Text style={styles.contactTitle}>Still need help?</Text>
              <Text style={styles.contactText}>
                Our support team is available 24/7 to assist you with any questions or concerns.
              </Text>
              <View style={styles.contactInfo}>
                <View style={styles.contactItem}>
                  <Ionicons name="mail" size={20} color="#2C4EEE" style={styles.contactIcon} />
                  <Text style={styles.contactDetail}>support@weels.ai</Text>
                </View>
                <View style={styles.contactItem}>
                  <Ionicons name="call" size={20} color="#2C4EEE" style={styles.contactIcon} />
                  <Text style={styles.contactDetail}>(123) 456-7890</Text>
                </View>
              </View>
            </View>
          </View>
        </Layout>
        {/* Render MicrosoftChatbot */}
        <WebChatWidget />
      </View>
    );
  }

  // Mobile app layout (native app)
  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.helpContainerMobile}>
          <Text style={styles.helpHeadingMobile}>HELP & SUPPORT</Text>
          
          <View style={styles.faqContainerMobile}>
            <Text style={styles.sectionTitleMobile}>Frequently Asked Questions</Text>
            {faqItems.map((item, index) => (
              <View key={index} style={styles.faqItemMobile}>
                <TouchableOpacity 
                  style={styles.faqQuestionMobile} 
                  onPress={() => toggleFaq(index)}
                >
                  <Text style={styles.faqQuestionTextMobile}>{item.question}</Text>
                  <Ionicons 
                    name={item.isOpen ? 'chevron-up' : 'chevron-down'} 
                    size={20} 
                    color="#2C4EEE" 
                  />
                </TouchableOpacity>
                {item.isOpen && (
                  <View style={styles.faqAnswerMobile}>
                    <Text style={styles.faqAnswerTextMobile}>{item.answer}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>

          <View style={styles.contactBoxMobile}>
            <Text style={styles.contactTitleMobile}>Still need help?</Text>
            <Text style={styles.contactTextMobile}>
              Our support team is available 24/7 to assist you with any questions or concerns.
            </Text>
            <View style={styles.contactInfoMobile}>
              <View style={styles.contactItemMobile}>
                <Ionicons name="mail" size={20} color="#2C4EEE" style={styles.contactIconMobile} />
                <Text style={styles.contactDetailMobile}>support@weels.ai</Text>
              </View>
              <View style={styles.contactItemMobile}>
                <Ionicons name="call" size={20} color="#2C4EEE" style={styles.contactIconMobile} />
                <Text style={styles.contactDetailMobile}>(123) 456-7890</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <Footer />
    </Layout>
  );
}

const styles = StyleSheet.create({
  // Web styles
  pageContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  helpContainer: {
    maxWidth: 1000,
    marginHorizontal: 'auto',
    padding: 32,
    width: '100%',
  },
  helpHeading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C4EEE',
    marginBottom: 32,
    textAlign: 'center',
  },
  faqContainer: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  faqItem: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  faqQuestion: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9ff',
  },
  faqQuestionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C4EEE',
    flex: 1,
    marginRight: 16,
  },
  faqAnswer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  faqAnswerText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#555',
  },
  contactBox: {
    backgroundColor: '#f8f9ff',
    borderRadius: 16,
    padding: 32,
    marginTop: 24,
  },
  contactTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2C4EEE',
    marginBottom: 16,
  },
  contactText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    marginBottom: 24,
  },
  contactInfo: {
    gap: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIcon: {
    marginRight: 12,
  },
  contactDetail: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  
  // Mobile styles
  helpContainerMobile: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  helpHeadingMobile: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C4EEE',
    marginBottom: 24,
    textAlign: 'center',
  },
  faqContainerMobile: {
    marginBottom: 30,
  },
  sectionTitleMobile: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  faqItemMobile: {
    marginBottom: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    overflow: 'hidden',
  },
  faqQuestionMobile: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9ff',
  },
  faqQuestionTextMobile: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C4EEE',
    flex: 1,
    marginRight: 12,
  },
  faqAnswerMobile: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  faqAnswerTextMobile: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
  },
  contactBoxMobile: {
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  contactTitleMobile: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2C4EEE',
    marginBottom: 12,
  },
  contactTextMobile: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    marginBottom: 20,
  },
  contactInfoMobile: {
    gap: 14,
  },
  contactItemMobile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIconMobile: {
    marginRight: 10,
  },
  contactDetailMobile: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});
