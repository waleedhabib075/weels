import { StyleSheet, View, SafeAreaView, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import SocialIntentsChat from '../../components/web/SocialIntentsChat';

export default function HelpScreen() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <Stack.Screen
        options={{
          title: 'Help & Support',
          headerShown: true,
        }}
      />
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.title}>How can we help you?</Text>
          <Text style={styles.subtitle}>
            Our support team is here to help you with any questions or issues you may have.
          </Text>
          
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Live Chat Support</Text>
            <Text style={styles.cardText}>
              Chat with our support team in real-time. We're available 24/7 to assist you.
            </Text>
            <View style={styles.chatContainer}>
              <SocialIntentsChat />
            </View>
          </View>

          <View style={styles.faqSection}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            
            <View style={styles.faqItem}>
              <Text style={styles.question}>How do I reset my password?</Text>
              <Text style={styles.answer}>
                You can reset your password by clicking on 'Forgot Password' on the login screen.
              </Text>
            </View>

            <View style={styles.faqItem}>
              <Text style={styles.question}>What payment methods do you accept?</Text>
              <Text style={styles.answer}>
                We accept all major credit cards, PayPal, and bank transfers.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  cardText: {
    fontSize: 15,
    color: '#4a4a4a',
    marginBottom: 20,
    lineHeight: 22,
  },
  chatContainer: {
    minHeight: 200,
    marginTop: 16,
  },
  faqSection: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#1a1a1a',
  },
  faqItem: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#2c3e50',
  },
  answer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});