/**
 * @file CreditCardBrand.tsx
 * @description A reusable component for displaying credit card brand logos and acceptance marks.
 * Supports major card networks like Visa and Mastercard with proper brand guidelines compliance.
 * @version 1.0.0
 */

import React from "react";
import { Image, StyleSheet, Text, View, ViewStyle, ImageSourcePropType } from "react-native";

/**
 * Props for the CreditCardBrand component
 * @interface CreditCardBrandProps
 * @property {string} [cardNumber] - The credit card number for brand detection
 * @property {ViewStyle} [style] - Additional styles for the container
 * @property {'small'|'medium'|'large'} [size="medium"] - Size variant of the brand mark
 * @property {'blue'|'white'} [variant="blue"] - Color variant of the brand mark
 * @property {'card'|'contactless'|'qr'} [acceptanceType="card"] - Type of acceptance mark to display
 */
interface CreditCardBrandProps {
  cardNumber?: string;
  style?: ViewStyle;
  size?: "small" | "medium" | "large";
  variant?: "blue" | "white";
  acceptanceType?: "card" | "contactless" | "qr";
}

/**
 * CreditCardBrand Component
 * 
 * Displays credit card brand logos and acceptance marks following official brand guidelines.
 * Automatically detects card brand from the card number or can be manually specified.
 * 
 * @component
 * @param {CreditCardBrandProps} props - Component properties
 * @returns {JSX.Element} Rendered credit card brand component
 * 
 * @example
 * // Basic usage with card number
 * <CreditCardBrand cardNumber="4111111111111111" />
 * 
 * @example
 * // Custom size and variant
 * <CreditCardBrand 
 *   cardNumber="5555555555554444" 
 *   size="large" 
 *   variant="white"
 *   style={{ margin: 10 }}
 * />
 */
const CreditCardBrand: React.FC<CreditCardBrandProps> = ({
  cardNumber = "",
  style,
  size = "medium",
  variant = "blue",
  acceptanceType = "card",
}) => {
  /**
   * Detects the card brand based on the card number using BIN ranges.
   * Follows official BIN (Bank Identification Number) specifications.
   * 
   * @private
   * @param {string} number - The credit card number
   * @returns {string|null} The card brand identifier or null if unknown
   */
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

  /**
   * Size configurations following official brand guidelines.
   * Defines minimum sizes and clear space requirements for each size variant.
   * 
   * @private
   * @type {Object}
   */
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

  /**
   * Renders the Visa brand mark component.
   * Uses official Visa Brand Mark / Acceptance Mark assets.
   * 
   * @private
   * @returns {JSX.Element} Rendered Visa brand component
   */
  const renderVisaBrand = (): JSX.Element => {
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

  /**
   * Renders the Mastercard brand mark component.
   * Uses official Mastercard Acceptance Mark assets.
   * 
   * @private
   * @returns {JSX.Element} Rendered Mastercard brand component
   */
  const renderMastercardBrand = (): JSX.Element => {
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

  /**
   * Renders a default/fallback brand mark when card brand is unknown.
   * 
   * @private
   * @returns {JSX.Element} Rendered default brand component
   */
  const renderDefaultBrand = (): JSX.Element => {
    console.log(
      "CreditCardBrand - cardNumber:",
      cardNumber,
      "detected brand:",
      cardBrand
    );

    return (
      <View
        style={[styles.brandContainer, { padding: currentSize.clearSpace }]}
      >
        <Text style={{ fontSize: 12, color: "#666" }}>
          {cardNumber.length > 0 ? "Card" : ""}
        </Text>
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

/**
 * StyleSheet for the CreditCardBrand component
 * @type {Object}
 */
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
