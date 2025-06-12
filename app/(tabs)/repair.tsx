import React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function RepairScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.text}>Welcome to the Repair Screen!</Text>

        {/* Add list of repair services and scheduling form */}
        <View style={styles.servicesContainer}>
          <Text style={styles.sectionTitle}>Repair Services</Text>
          <View style={styles.serviceItem}>
            <Text style={styles.serviceText}>Oil Change</Text>
          </View>
          <View style={styles.serviceItem}>
            <Text style={styles.serviceText}>Brake Inspection</Text>
          </View>
          <View style={styles.serviceItem}>
            <Text style={styles.serviceText}>Tire Rotation</Text>
          </View>
        </View>
        <View style={styles.scheduleFormContainer}>
          <Text style={styles.sectionTitle}>Schedule a Repair</Text>
          {/* Add form elements here */}
        </View>

        {/* Add sections for repair history and recommended services */}
        <View style={styles.historyContainer}>
          <Text style={styles.sectionTitle}>Repair History</Text>
          <View style={styles.historyItem}>
            <Text style={styles.historyText}>Oil Change - 01/01/2023</Text>
          </View>
          <View style={styles.historyItem}>
            <Text style={styles.historyText}>
              Brake Inspection - 02/15/2023
            </Text>
          </View>
        </View>
        <View style={styles.recommendedContainer}>
          <Text style={styles.sectionTitle}>Recommended Services</Text>
          <View style={styles.recommendedItem}>
            <Text style={styles.recommendedText}>Battery Replacement</Text>
          </View>
          <View style={styles.recommendedItem}>
            <Text style={styles.recommendedText}>Engine Tune-Up</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#f9f9f9",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    paddingBottom: screenHeight * 0.1, // 10% of screen height
    paddingHorizontal: screenWidth * 0.05,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: screenHeight * 0.02,
  },
  sectionTitle: {
    fontSize: screenWidth * 0.055,
    fontWeight: "bold",
    marginBottom: screenHeight * 0.02,
    color: "#333",
  },
  servicesContainer: {
    marginVertical: screenHeight * 0.02,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: screenWidth * 0.04,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  scheduleFormContainer: {
    marginVertical: screenHeight * 0.02,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: screenWidth * 0.04,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  historyContainer: {
    marginVertical: screenHeight * 0.02,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: screenWidth * 0.04,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  recommendedContainer: {
    marginVertical: screenHeight * 0.02,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: screenWidth * 0.04,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  serviceItem: {
    marginVertical: screenHeight * 0.01,
    padding: screenWidth * 0.03,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  serviceText: {
    fontSize: screenWidth * 0.045,
    color: "#333",
  },
  historyItem: {
    marginVertical: screenHeight * 0.01,
    padding: screenWidth * 0.03,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  historyText: {
    fontSize: screenWidth * 0.045,
    color: "#333",
  },
  recommendedItem: {
    marginVertical: screenHeight * 0.01,
    padding: screenWidth * 0.03,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  recommendedText: {
    fontSize: screenWidth * 0.045,
    color: "#333",
  },
});
