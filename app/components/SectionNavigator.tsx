import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

// Get device dimensions
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const isDesktop = SCREEN_WIDTH >= 768;

interface SectionNavigatorProps {
  activeSection: "hero" | "about" | "join";
  onHomePress: () => void;
  onAboutPress: () => void;
  onJoinPress: () => void;
}

const SectionNavigator: React.FC<SectionNavigatorProps> = ({
  activeSection,
  onHomePress,
  onAboutPress,
  onJoinPress,
}) => {
  // Animation values for buttons
  const buttonScale1 = useRef(new Animated.Value(1)).current;
  const buttonScale2 = useRef(new Animated.Value(1)).current;
  const buttonScale3 = useRef(new Animated.Value(1)).current;

  const animateButton = (scaleValue: Animated.Value, onPress: () => void) => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      onPress();
    }, 50);
  };

  const navigationItems = [
    {
      id: "hero",
      emoji: "🏠",
      label: "Home",
      color: "#FF6B6B",
      scale: buttonScale1,
      onPress: onHomePress,
    },
    {
      id: "about",
      emoji: "ℹ️",
      label: "About",
      color: "#4ECDC4",
      scale: buttonScale2,
      onPress: onAboutPress,
    },
    {
      id: "join",
      emoji: "✉️",
      label: "Join",
      color: "#45B7D1",
      scale: buttonScale3,
      onPress: onJoinPress,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.navigator}>
        {navigationItems.map((item, index) => {
          const isActive = activeSection === item.id;

          return (
            <Animated.View
              key={item.id}
              style={[
                styles.buttonWrapper,
                { transform: [{ scale: item.scale }] },
                isActive && styles.activeButtonWrapper,
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.navButton,
                  { backgroundColor: item.color },
                  isActive && styles.activeNavButton,
                ]}
                onPress={() => animateButton(item.scale, item.onPress)}
                activeOpacity={0.8}
              >
                {/* Glow effect for active button */}
                {isActive && (
                  <View
                    style={[styles.glowEffect, { backgroundColor: item.color }]}
                  />
                )}

                {/* Button content */}
                <View style={styles.buttonContent}>
                  <Text
                    style={[
                      styles.navButtonText,
                      isActive && styles.activeNavButtonText,
                    ]}
                  >
                    {item.emoji}
                  </Text>
                  <Text
                    style={[
                      styles.navButtonLabel,
                      isActive && styles.activeNavButtonLabel,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>

                {/* Active indicator dot */}
                {isActive && <View style={styles.activeIndicator} />}
              </TouchableOpacity>

              {/* Connection line between buttons */}
              {index < navigationItems.length - 1 && (
                <View
                  style={[
                    styles.connectionLine,
                    isActive && styles.activeConnectionLine,
                  ]}
                />
              )}
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create<{
  container: ViewStyle;
  navigator: ViewStyle;
  buttonWrapper: ViewStyle;
  activeButtonWrapper: ViewStyle;
  navButton: ViewStyle;
  activeNavButton: ViewStyle;
  glowEffect: ViewStyle;
  buttonContent: ViewStyle;
  navButtonText: TextStyle;
  activeNavButtonText: TextStyle;
  navButtonLabel: TextStyle;
  activeNavButtonLabel: TextStyle;
  activeIndicator: ViewStyle;
  connectionLine: ViewStyle;
  activeConnectionLine: ViewStyle;
}>({
  container: {
    position: "absolute",
    top: "50%",
    right: isDesktop ? 20 : 15,
    transform: [{ translateY: -120 }],
    zIndex: 1000,
  } as ViewStyle,

  navigator: {
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    borderRadius: 50,
    paddingVertical: 15,
    paddingHorizontal: 8,
    backdropFilter: "blur(10px)",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 15,
  } as ViewStyle,

  buttonWrapper: {
    alignItems: "center",
    position: "relative",
  } as ViewStyle,

  activeButtonWrapper: {
    transform: [{ scale: 1.05 }],
  } as ViewStyle,

  navButton: {
    width: isDesktop ? 70 : 65,
    height: isDesktop ? 70 : 65,
    borderRadius: isDesktop ? 35 : 32.5,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
    position: "relative",
    overflow: "hidden",
  } as ViewStyle,

  activeNavButton: {
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 12,
    transform: [{ scale: 1.1 }],
  } as ViewStyle,

  glowEffect: {
    position: "absolute",
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 50,
    opacity: 0.3,
    zIndex: -1,
  } as ViewStyle,

  buttonContent: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  } as ViewStyle,

  navButtonText: {
    fontSize: isDesktop ? 24 : 22,
    textAlign: "center",
    lineHeight: isDesktop ? 28 : 26,
  } as TextStyle,

  activeNavButtonText: {
    fontSize: isDesktop ? 26 : 24,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  } as TextStyle,

  navButtonLabel: {
    fontSize: isDesktop ? 10 : 9,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    marginTop: -1,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0.5, height: 0.5 },
    textShadowRadius: 1,
    textTransform: "uppercase",
  } as TextStyle,

  activeNavButtonLabel: {
    fontSize: isDesktop ? 11 : 10,
    fontWeight: "700",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  activeIndicator: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  } as ViewStyle,

  connectionLine: {
    width: 2,
    height: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    marginVertical: 8,
    borderRadius: 1,
  } as ViewStyle,

  activeConnectionLine: {
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    width: 3,
    shadowColor: "#fff",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  } as ViewStyle,
});

export default SectionNavigator;
