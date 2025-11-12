import { getFontStyle } from "@/utils/fontHelper";
import { saveService } from "@/utils/serviceStorage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";

const AddServicesScreen = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const { carId } = useLocalSearchParams<{ carId: string }>();

  const [service, setService] = useState({
    name: "",
    date: "",
    mileage: "",
    cost: "",
    notes: "",
  });

  const handleSave = async () => {
    try {
      // Ensure we have a valid carId
      if (!carId) {
        console.error("No car ID provided");
        Alert.alert("Error", "No car selected. Please go back and try again.");
        return;
      }

      // Create a new service object
      const newService = {
        name: service.name.trim(),
        date: service.date.trim(),
        mileage: service.mileage.trim(),
        cost: service.cost.trim(),
        notes: service.notes.trim(),
        carId: carId.toString(),
        serviceType: "custom" as const, // Default to 'custom' for now, can be changed based on UI
      };

      // Validate required fields
      if (
        !newService.name ||
        !newService.date ||
        !newService.mileage ||
        !newService.cost
      ) {
        // TODO: Show error to user
        console.error("Please fill in all required fields");
        return;
      }

      // Save the service
      const savedService = await saveService(newService);
      console.log("Service saved:", savedService);

      // Navigate back to the car details page with refresh flag
      router.push({
        pathname: "/savedCarDetails",
        params: {
          carId: carId,
          refresh: Date.now().toString(),
        },
      });
    } catch (error) {
      console.error("Error saving service:", error);
      // TODO: Show error message to the user
      // Example: Alert.alert('Error', 'Failed to save service. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "dark-content" : "light-content"}
      />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/savedCarDetails")}
        />
        <Text
          style={[styles.headerTitle, { color: theme.colors.text.inverse }]}
        >
          Add Service
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.formContainer}>
          {/* Service Name */}
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text.primary }]}>
              Service Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: theme.colors.text.primary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="e.g., Oil Change, Tire Rotation"
              placeholderTextColor={theme.colors.text.secondary}
              value={service.name}
              onChangeText={(text) => setService({ ...service, name: text })}
            />
          </View>

          {/* Service Date */}
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text.primary }]}>
              Date
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: theme.colors.text.primary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="MM/DD/YYYY"
              placeholderTextColor={theme.colors.text.secondary}
              value={service.date}
              onChangeText={(text) => setService({ ...service, date: text })}
              keyboardType="numbers-and-punctuation"
            />
          </View>

          {/* Mileage */}
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text.primary }]}>
              Mileage
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: theme.colors.text.primary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="Current mileage"
              placeholderTextColor={theme.colors.text.secondary}
              value={service.mileage}
              onChangeText={(text) => setService({ ...service, mileage: text })}
              keyboardType="numeric"
            />
          </View>

          {/* Cost */}
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text.primary }]}>
              Cost
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: theme.colors.text.primary,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="0.00"
              placeholderTextColor={theme.colors.text.secondary}
              value={service.cost}
              onChangeText={(text) => setService({ ...service, cost: text })}
              keyboardType="decimal-pad"
            />
          </View>

          {/* Notes */}
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text.primary }]}>
              Notes
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.notesInput,
                {
                  color: theme.colors.text.primary,
                  borderColor: theme.colors.border,
                  textAlignVertical: "top",
                  minHeight: 100,
                  paddingTop: 12,
                },
              ]}
              placeholder="Any additional notes about the service..."
              placeholderTextColor={theme.colors.text.secondary}
              value={service.notes}
              onChangeText={(text) => setService({ ...service, notes: text })}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Service</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const useStyles = createThemedStyles((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    ...getFontStyle("h3"),
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    padding: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    ...getFontStyle("body1", "medium"),
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    ...getFontStyle("body1"),
  },
  notesInput: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  saveButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  saveButtonText: {
    ...getFontStyle("button"),
    color: theme.colors.text.inverse,
    fontWeight: "700",
    textTransform: "uppercase",
  },
}));

export default AddServicesScreen;
