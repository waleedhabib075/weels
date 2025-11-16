import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

export interface SubscriptionCardProps {
  title: string;
  price: string;
  description: string;
  isSelected?: boolean;
  isPopular?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  title,
  price,
  description,
  isSelected = false,
  isPopular = false,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.selectedCard, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Popular Badge */}
      {isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>POPULAR</Text>
        </View>
      )}

      {/* Title (Package Name) */}
      <Text style={styles.title}>{title}</Text>

      {/* Price */}
      <Text style={styles.price}>{price}</Text>

      {/* Description */}
      <Text style={styles.description}>{description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    position: "relative",
    marginBottom: 12,
  },
  selectedCard: {
    borderColor: "#0f9336",
    borderWidth: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
    textAlign: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f9336",
    marginBottom: 6,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    lineHeight: 20,
  },
  popularBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#0f9336",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  popularText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
