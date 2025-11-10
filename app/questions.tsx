import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useCarSearch } from "../context/preferencesContext";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";
import CurrencyInputWithSlider from "./components/priceInput";

export default function QuestionnaireScreen() {
  const { theme } = useTheme();
  const styles = useStyles();
  const { filters, updateFilter, resetFilters } = useCarSearch();

  const router = useRouter();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const questions = [
    "price",
    "category",
    "engine",
    "transmission",
    "drivetrain",
    "manufacturer",
    "color",
  ];
  const totalQuestions = questions.length;

  const handlePriceChange = (type: "min" | "max", value: number) => {
    updateFilter(type === "min" ? "minPrice" : "maxPrice", value);
  };

  const handleMultiSelectChange = (
    field: keyof typeof filters,
    value: string
  ) => {
    const currentValues = filters[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];

    updateFilter(field, newValues);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    router.push("/p");
  };

  const currentField = questions[currentQuestion];
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  const progressPercentage = ((currentQuestion + 1) / totalQuestions) * 100;

  // Get the title based on current field
  const getQuestionTitle = () => {
    switch (currentField) {
      case "price":
        return "What is your budget?";
      case "category":
        return "Select vehicle type(s)";
      case "engine":
        return "Select engine type(s)";
      case "transmission":
        return "Select transmission type(s)";
      case "drivetrain":
        return "Select drivetrain(s)";
      case "manufacturer":
        return "Select make(s)";
      case "color":
        return "Select color(s)";
      default:
        return `What ${currentField} are you interested in?`;
    }
  };

  // Render function for different input types
  const renderQuestionInput = () => {
    switch (currentField) {
      case "price":
        return (
          <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(300)}
            style={styles.inputContainer}
          >
            <View style={styles.priceCont}>
              <Text style={styles.questionText}>What is your budget?</Text>
              <CurrencyInputWithSlider
                value={filters.minPrice}
                onValueChange={(value) => handlePriceChange("min", value)}
                minAmount={5000}
                maxAmount={100000}
                label="Minimum"
              />
              <CurrencyInputWithSlider
                value={filters.maxPrice}
                onValueChange={(value) => handlePriceChange("max", value)}
                minAmount={5000}
                maxAmount={100000}
                label="Maximum"
              />
            </View>
          </Animated.View>
        );

      case "category":
        return renderMultiSelectOptions([
          "SUV",
          "Sedan",
          "Hatchback",
          "Sports Car",
          "Muscle Car",
          "Truck",
          "Luxury",
          "Electric",
          "Convertible",
        ]);

      case "engine":
        // Separated gas and non-gas options
        return renderMultiSelectOptions(
          [
            "4 Cylinder",
            "V6",
            "V8",
            "Turbo/Supercharged", // Left column (gas options)
            "Electric",
            "Hybrid",
          ] // Right column (non-gas options)
        );

      case "transmission":
        return renderMultiSelectOptions(["Automatic", "Manual"]);

      case "drivetrain":
        return renderMultiSelectOptions(["FWD", "RWD", "AWD", "4WD"]);

      case "manufacturer":
        return renderMultiSelectOptions([
          "Toyota",
          "Ford",
          "Honda",
          "Chevrolet",
          "Ferrari",
          "Nissan",
          "BMW",
          "Mercedes-Benz",
          "Volkswagen",
          "Lamborghini",
          "Mazda",
          "Rolls-Royce",
          "Hyundai",
          "Ram",
          "Bentley",
          "Subaru",
          "Kia",
          "Tesla",
        ]);

      case "color":
        return renderUpdatedColorOptions();

      default:
        return null;
    }
  };

  // Multi-select options renderer for columns
  const renderMultiSelectColumns = (
    leftOptions: string[],
    rightOptions: string[]
  ) => (
    <Animated.View
      entering={FadeIn.duration(300)}
      exiting={FadeOut.duration(300)}
      style={styles.inputContainer}
    >
      <Text style={styles.questionText}>{getQuestionTitle()}</Text>
      <Text style={styles.subText}>Select all that apply</Text>

      <ScrollView
        style={styles.optionsScrollView}
        contentContainerStyle={styles.optionsContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.optionsColumnsContainer}>
          {/* Left Column */}
          <View style={styles.optionsColumn}>
            {leftOptions.map((option) => (
              <Pressable
                key={option}
                style={[
                  styles.optionButton,
                  (
                    filters[currentField as keyof typeof filters] as string[]
                  ).includes(option)
                    ? styles.selectedOption
                    : null,
                ]}
                onPress={() =>
                  handleMultiSelectChange(
                    currentField as keyof typeof filters,
                    option
                  )
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    (
                      filters[currentField as keyof typeof filters] as string[]
                    ).includes(option)
                      ? styles.selectedOptionText
                      : null,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Right Column */}
          <View style={styles.optionsColumn}>
            {rightOptions.map((option) => (
              <Pressable
                key={option}
                style={[
                  styles.optionButton,
                  (
                    filters[currentField as keyof typeof filters] as string[]
                  ).includes(option)
                    ? styles.selectedOption
                    : null,
                ]}
                onPress={() =>
                  handleMultiSelectChange(
                    currentField as keyof typeof filters,
                    option
                  )
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    (
                      filters[currentField as keyof typeof filters] as string[]
                    ).includes(option)
                      ? styles.selectedOptionText
                      : null,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );

  // Multi-select options renderer
  const renderMultiSelectOptions = (options: string[]) => (
    <Animated.View
      entering={FadeIn.duration(300)}
      exiting={FadeOut.duration(300)}
      style={styles.inputContainer}
    >
      <Text style={styles.questionText}>{getQuestionTitle()}</Text>
      <Text style={styles.subText}>Select all that apply</Text>

      <ScrollView
        style={styles.optionsScrollView}
        contentContainerStyle={styles.optionsContentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.optionsGrid}>
          {options.map((option) => (
            <Pressable
              key={option}
              style={[
                styles.optionButton,
                (
                  filters[currentField as keyof typeof filters] as string[]
                ).includes(option)
                  ? styles.selectedOption
                  : null,
              ]}
              onPress={() =>
                handleMultiSelectChange(
                  currentField as keyof typeof filters,
                  option
                )
              }
            >
              <Text
                style={[
                  styles.optionText,
                  (
                    filters[currentField as keyof typeof filters] as string[]
                  ).includes(option)
                    ? styles.selectedOptionText
                    : null,
                ]}
              >
                {option}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </Animated.View>
  );

  // Updated Color options renderer with specific colors
  const renderUpdatedColorOptions = () => {
    const carColors = [
      { name: "White", hex: "#FFFFFF" }, // White
      { name: "Silver", hex: "#C0C0C0" }, // Silver
      { name: "Blue", hex: "#0000FF" }, // Blue
      { name: "Red", hex: "#FF0000" }, // Red
      { name: "Green", hex: "#008000" }, // Green
      { name: "Brown", hex: "#A52A2A" }, // Brown
      { name: "Orange", hex: "#FFA500" }, // Orange
      { name: "Yellow", hex: "#FFFF00" }, // Yellow
      { name: "Gold", hex: "#FFD700" }, // Gold
      { name: "Purple", hex: "#800080" }, // Purple
    ];

    return (
      <Animated.View
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(300)}
        style={styles.inputContainer}
      >
        <Text style={styles.questionText}>{getQuestionTitle()}</Text>
        <Text style={styles.subText}>Select all that apply</Text>

        <ScrollView
          style={{ maxHeight: 350 }}
          contentContainerStyle={styles.colorGridContainer}
        >
          {carColors.map((color) => (
            <Pressable
              key={color.name}
              style={[
                styles.colorGridItem,
                { backgroundColor: color.hex },
                filters.color.includes(color.name)
                  ? styles.selectedColorOption
                  : null,
              ]}
              onPress={() => handleMultiSelectChange("color", color.name)}
            >
              {filters.color.includes(color.name) && (
                <View style={styles.checkmark}>
                  <Text
                    style={[
                      styles.checkmarkText,
                      // Adjust checkmark color for visibility on light colors
                      color.name === "White" ||
                      color.name === "Yellow" ||
                      color.name === "Silver" ||
                      color.name === "Gold"
                        ? { color: "#000000" }
                        : {},
                    ]}
                  >
                    ✓
                  </Text>
                </View>
              )}
            </Pressable>
          ))}
        </ScrollView>
      </Animated.View>
    );
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.topBar}>
            <BackButton text="Back" position="bottom-left" />
            <Text style={styles.headerText}>Questionnaire</Text>
            <TouchableOpacity onPress={resetFilters}>
              <Text style={styles.skipText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.questionContainer}>{renderQuestionInput()}</View>

          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  { width: `${progressPercentage}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              Question {currentQuestion + 1} of {totalQuestions}
            </Text>
          </View>

          <View style={styles.navigationButtons}>
            <Pressable
              style={[
                styles.navButton,
                { opacity: currentQuestion === 0 ? 0.5 : 1 },
              ]}
              onPress={handlePreviousQuestion}
              disabled={currentQuestion === 0}
            >
              <View style={styles.buttonContent}>
                <Image
                  source={require("../assets/images/back.png")}
                  style={styles.arrowImage}
                />
                <Text style={styles.buttonText}>Back</Text>
              </View>
            </Pressable>

            <Pressable style={styles.navButton} onPress={handleNextQuestion}>
              <View style={styles.buttonContent}>
                <Text style={styles.buttonText}>
                  {isLastQuestion ? "Submit" : "Next"}
                </Text>
                <Image
                  source={require("../assets/images/next.png")}
                  style={styles.arrowImage}
                />
              </View>
            </Pressable>
          </View>
          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={styles.finishbuttonText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
    </GestureHandlerRootView>
  );
}

const useStyles = createThemedStyles(
  (theme: {
    colors: {
      background: any;
      text: { secondary: any; primary: any; inverse: any };
      border: any;
      primary: any;
      card: any;
      error: any;
      button: { primary: any };
    };
    spacing: {
      screenPadding: any;
      xs: any;
      xl: any;
      md: any;
      sm: any;
      lg: any;
      xxs: any;
    };
    typography: {
      fontSize: { lg: any; sm: any; xl: any; md: any };
      fontWeight: { semiBold: any; medium: any; bold: any };
      fontFamily: { primary: any };
    };
    borderRadius: { sm: any; md: any };
    components: { input: { height: any } };
    shadows: {
      sm: {
        shadowColor: any;
        shadowOffset: any;
        shadowOpacity: any;
        shadowRadius: any;
        elevation: any;
      };
    };
  }) =>
    StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: theme.colors.background,
      },
      newCont: {
        maxHeight: 250,
        minHeight: 250,
      },
      topBar: {
        flex: 1,
        marginTop: 40,
        maxHeight: 60,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: theme.spacing.screenPadding,
      },
      headerText: {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.semiBold,
        fontFamily: theme.typography.fontFamily.primary,
      },
      skipText: {
        fontFamily: theme.typography.fontFamily.primary,
        color: theme.colors.text.secondary,
      },
      icon: {
        width: 30,
        height: 30,
      },
      priceCont: {
        gap: theme.spacing.xs,
      },
      progressContainer: {
        paddingHorizontal: theme.spacing.xl,
        marginVertical: theme.spacing.md,
      },
      progressBarBackground: {
        height: 8,
        backgroundColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        overflow: "hidden",
      },
      progressBarFill: {
        height: "100%",
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.sm,
      },
      progressText: {
        textAlign: "center",
        marginTop: theme.spacing.sm,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.primary,
        fontFamily: theme.typography.fontFamily.primary,
      },
      questionContainer: {
        flex: 1,
        paddingHorizontal: theme.spacing.xl,
        justifyContent: "center",
      },
      questionText: {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: theme.typography.fontWeight.medium,
        color: theme.colors.primary,
        marginBottom: theme.spacing.xl,
        fontFamily: theme.typography.fontFamily.primary,
        textAlign: "center",
      },
      inputContainer: {
        width: "100%",
      },
      input: {
        width: "100%",
        height: theme.components.input.height,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.lg,
        backgroundColor: theme.colors.card,
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.text.primary,
        shadowColor: theme.shadows.sm.shadowColor,
        shadowOffset: theme.shadows.sm.shadowOffset,
        shadowOpacity: theme.shadows.sm.shadowOpacity,
        shadowRadius: theme.shadows.sm.shadowRadius,
        elevation: theme.shadows.sm.elevation,
        fontFamily: theme.typography.fontFamily.primary,
      },
      inputError: {
        borderColor: theme.colors.error,
        borderWidth: 1,
      },
      errorText: {
        color: theme.colors.error,
        fontSize: theme.typography.fontSize.sm,
        marginTop: theme.spacing.xs,
        fontFamily: theme.typography.fontFamily.primary,
        textAlign: "center",
      },
      navigationButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: theme.spacing.xl,
        paddingBottom: theme.spacing.xl,
      },
      navButton: {
        padding: theme.spacing.sm,
      },
      buttonContent: {
        flexDirection: "row",
        alignItems: "center",
      },
      buttonText: {
        fontSize: theme.typography.fontSize.md,
        fontWeight: theme.typography.fontWeight.medium,
        fontFamily: theme.typography.fontFamily.primary,
        color: theme.colors.primary,
        textTransform: "uppercase",
      },
      arrowIcon: {
        fontSize: 20,
        fontWeight: "bold",
        color: theme.colors.primary,
        marginHorizontal: theme.spacing.xxs,
      },
      backArrow: {
        marginRight: theme.spacing.xxs,
      },
      submitButton: {
        width: "100%",
        backgroundColor: theme.colors.button.primary,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.md,
        alignItems: "center",
        justifyContent: "center",
        marginTop: theme.spacing.md,
        minHeight: 48,
      },
      submitButtonText: {
        color: theme.colors.text.inverse,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.medium,
        fontFamily: theme.typography.fontFamily.primary,
        textTransform: "uppercase",
      },
      optionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: theme.spacing.md,
      },
      optionsScrollView: {
        maxHeight: 350, // Set a fixed height for the scrollable area
        marginVertical: theme.spacing.md,
      },
      optionsContentContainer: {
        paddingVertical: theme.spacing.md,
      },
      optionsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between", // More structured spacing
        paddingHorizontal: theme.spacing.xs,
      },
      // New styles for two columns layout
      optionsColumnsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: theme.spacing.xs,
      },
      optionsColumn: {
        width: "48%", // Just under half to leave some space between columns
      },
      optionButton: {
        width: "48%", // Two per row with spacing
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.card,
        shadowColor: theme.shadows.sm.shadowColor,
        shadowOffset: theme.shadows.sm.shadowOffset,
        shadowOpacity: theme.shadows.sm.shadowOpacity,
        shadowRadius: theme.shadows.sm.shadowRadius,
        alignItems: "center",
        justifyContent: "center",
      },
      selectedOption: {
        backgroundColor: "#FFC83E",
        borderColor: theme.colors.primary,
      },
      optionText: {
        color: "black",
        fontSize: 16, // Increased from sm to md
        fontFamily: theme.typography.fontFamily.primary,
        textAlign: "center",
        fontWeight: theme.typography.fontWeight.medium, // Increased font weight
      },
      selectedOptionText: {
        color: theme.colors.text.inverse,
        fontWeight: theme.typography.fontWeight.medium,
        fontSize: 16, // Increased from sm to md
      },
      colorOptionsContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: theme.spacing.lg,
        paddingHorizontal: theme.spacing.md,
      },
      colorOption: {
        width: 45,
        height: 45,
        marginHorizontal: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
        shadowColor: theme.shadows.sm.shadowColor,
        shadowOffset: theme.shadows.sm.shadowOffset,
        shadowOpacity: theme.shadows.sm.shadowOpacity,
        shadowRadius: theme.shadows.sm.shadowRadius,
        elevation: theme.shadows.sm.elevation,
      },
      selectedColorText: {
        marginTop: theme.spacing.md,
        color: theme.colors.text.secondary,
        fontSize: theme.typography.fontSize.sm,
        fontFamily: theme.typography.fontFamily.primary,
        textAlign: "center",
      },
      subText: {
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.text.secondary,
        marginBottom: theme.spacing.md,
        fontFamily: theme.typography.fontFamily.primary,
        textAlign: "center",
      },
      textArea: {
        width: "100%",
        height: 120,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        backgroundColor: theme.colors.card,
        fontSize: theme.typography.fontSize.md,
        color: theme.colors.text.primary,
        shadowColor: theme.shadows.sm.shadowColor,
        shadowOffset: theme.shadows.sm.shadowOffset,
        shadowOpacity: theme.shadows.sm.shadowOpacity,
        shadowRadius: theme.shadows.sm.shadowRadius,
        elevation: theme.shadows.sm.elevation,
        fontFamily: theme.typography.fontFamily.primary,
      },
      arrowImage: {
        width: 18,
        height: 18,
        marginHorizontal: theme.spacing.xxs,
      },
      colorGridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginVertical: theme.spacing.lg,
        paddingHorizontal: theme.spacing.xs,
      },
      colorGridItem: {
        width: "22%", // 4 per row with spacing
        height: 10,
        aspectRatio: 1, // Make them square
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        shadowColor: theme.shadows.sm.shadowColor,
        shadowOffset: theme.shadows.sm.shadowOffset,
        shadowOpacity: theme.shadows.sm.shadowOpacity,
        shadowRadius: theme.shadows.sm.shadowRadius,
        elevation: theme.shadows.sm.elevation,
      },
      selectedColorOption: {
        borderWidth: 2,
        borderColor: theme.colors.primary,
      },
      checkmark: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
      },
      checkmarkText: {
        color: theme.colors.text.inverse,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.bold,
        textShadowColor: "rgba(0, 0, 0, 0.75)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 1,
      },
      button: {
        backgroundColor: "#FFC83E",
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.xl,
        marginHorizontal: theme.spacing.screenPadding,
        alignItems: "center",
      },
      finishbuttonText: {
        color: theme.colors.text.inverse,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.semiBold,
        textTransform: "uppercase",
      },
    })
);
