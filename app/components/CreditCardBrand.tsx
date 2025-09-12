import React from "react";
import { Image, StyleSheet, Text, View, ViewStyle } from "react-native";

interface CreditCardBrandProps {
  cardNumber?: string;
  style?: ViewStyle;
  size?: "small" | "medium" | "large";
  variant?: "blue" | "white";
  acceptanceType?: "card" | "contactless" | "qr";
}

const CreditCardBrand: React.FC<CreditCardBrandProps> = ({
  cardNumber = "",
  style,
  size = "medium",
  variant = "blue",
  acceptanceType = "card",
}) => {
  // Detect card brand based on card number
  const getCardBrand = (number: string): string | null => {
    const cleanNumber = number.replace(/\s/g, "");

    // Visa: starts with 4
    if (cleanNumber.startsWith("4")) {
      return "visa";
    }

    // Mastercard: starts with 51-55, 2221-2720
    if (
      (cleanNumber.length >= 2 &&
        cleanNumber.substring(0, 2) >= "51" &&
        cleanNumber.substring(0, 2) <= "55") ||
      (cleanNumber.length >= 4 &&
        cleanNumber.substring(0, 4) >= "2221" &&
        cleanNumber.substring(0, 4) <= "2720")
    ) {
      return "mastercard";
    }

    return null;
  };

  const cardBrand = getCardBrand(cardNumber);

  // Size configurations following official brand guidelines
  // Minimum sizes and clear space requirements per brand guidelines
  const sizeConfig = {
    small: {
      width: 45, // Minimum size per Mastercard guidelines
      height: 28,
      clearSpace: 4, // Clear space around the mark
    },
    medium: {
      width: 60,
      height: 38,
      clearSpace: 6,
    },
    large: {
      width: 80,
      height: 50,
      clearSpace: 8,
    },
  };

  const currentSize = sizeConfig[size];

  const renderVisaBrand = () => {
    // Use official Visa Brand Mark / Acceptance Mark
    // Following Visa Merchant Signage Brand Guidelines
    const imageSource =
      variant === "white"
        ? require("../../assets/images/Visa_Brandmark_White_RGB_2021.png")
        : require("../../assets/images/Visa_Brandmark_Blue_RGB_2021.png");

    return (
      <View
        style={[styles.brandContainer, { padding: currentSize.clearSpace }]}
      >
        <Image
          source={imageSource}
          style={[
            styles.brandImage,
            {
              width: currentSize.width,
              height: currentSize.height,
              backgroundColor: "rgba(255,0,0,0.1)", // Debug: red background to see if container is there
            },
          ]}
          resizeMode="contain"
          onError={(error) => console.log("Visa image error:", error)}
          onLoad={() => console.log("Visa image loaded successfully")}
        />
      </View>
    );
  };

  const renderMastercardBrand = () => {
    // Use official Mastercard Acceptance Mark (interlocking circles + wordmark)
    // Following Mastercard Brand Center guidelines
    // Choose specific mark matching acceptance type (card, contactless, QR)
    let imageSource;

    // Select appropriate size based on acceptance type and size
    if (size === "small") {
      imageSource = require("../../assets/images/ma_symbol_opt_45_1x.png");
    } else if (size === "medium") {
      imageSource = require("../../assets/images/ma_symbol_opt_53_1x.png");
    } else {
      imageSource = require("../../assets/images/ma_symbol_opt_63_1x.png");
    }

    return (
      <View
        style={[styles.brandContainer, { padding: currentSize.clearSpace }]}
      >
        <Image
          source={imageSource}
          style={[
            styles.brandImage,
            {
              width: currentSize.width,
              height: currentSize.height,
              backgroundColor: "rgba(0,255,0,0.1)", // Debug: green background to see if container is there
            },
          ]}
          resizeMode="contain"
          onError={(error) => console.log("Mastercard image error:", error)}
          onLoad={() => console.log("Mastercard image loaded successfully")}
        />
      </View>
    );
  };

  const renderBrand = () => {
    console.log(
      "CreditCardBrand - cardNumber:",
      cardNumber,
      "detected brand:",
      cardBrand
    );

    switch (cardBrand) {
      case "visa":
        console.log("Rendering Visa brand");
        return renderVisaBrand();
      case "mastercard":
        console.log("Rendering Mastercard brand");
        return renderMastercardBrand();
      default:
        console.log("No brand detected, showing fallback");
        return (
          <View
            style={[styles.brandContainer, { padding: currentSize.clearSpace }]}
          >
            <Text style={{ fontSize: 12, color: "#666" }}>
              {cardNumber.length > 0 ? "Card" : ""}
            </Text>
          </View>
        );
    }
  };

  return <View style={[styles.container, style]}>{renderBrand()}</View>;
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  brandContainer: {
    // Container for proper clear space implementation
    // Following official brand guidelines for minimum clear space
    justifyContent: "center",
    alignItems: "center",
  },
  brandImage: {
    // Maintain aspect ratio and follow brand guidelines
    // No alterations, stretching, or effects as per guidelines
    // Preserve original colors and proportions
  },
});

export default CreditCardBrand;
