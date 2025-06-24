import { RouteProp } from "@react-navigation/native";
import React, { useState } from "react";
import { SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";
import CustomBottomNavigation from "./components/customBottomNavigation";

interface NewCarsScreenProps {
  route: RouteProp<{ params: { carNumber: number } }, "params">;
}

export default function NewCarsScreen({ route }: NewCarsScreenProps) {
  const { carNumber } = route?.params || { carNumber: 1 };
  const [vin, setVin] = useState("");
  const [mileage, setMileage] = useState("");
  const [asOfDate, setAsOfDate] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Car {carNumber}</Text>
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>VIN</Text>
        <TextInput
          style={styles.input}
          value={vin}
          onChangeText={setVin}
          placeholder="Enter VIN"
          placeholderTextColor="#888"
        />
      </View>
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Current mileage</Text>
        <TextInput
          style={styles.input}
          value={mileage}
          onChangeText={setMileage}
          placeholder="Enter current mileage"
          keyboardType="numeric"
          placeholderTextColor="#888"
        />
      </View>
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>As of date</Text>
        <TextInput
          style={styles.input}
          value={asOfDate}
          onChangeText={setAsOfDate}
          placeholder="Enter date"
          placeholderTextColor="#888"
        />
      </View>
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
});
