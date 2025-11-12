"use client";
import Layout from "@/components/layout";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const isMobile = width < 768;
  const isDesktop = width >= 1024;

  const styles = useMemo(() => {
    return StyleSheet.create({
      container: { flex: 1, width: "100%" },

      scrollContent: {
        flexGrow: 1,
        width: "100%",
        paddingBottom: isMobile ? 144 : 0,
      },

      contentWrapper: {
        flex: 1,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        minHeight: height,
        paddingHorizontal: 16,
        paddingTop: 16,
      },

      /* ==================== MOBILE ==================== */
      mobileHero: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
      },

      mobileTitle: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 19.2,
        lineHeight: 24,
        textAlign: "center",
        textShadowColor: "rgba(0,0,0,0.8)",
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
        includeFontPadding: false,
        paddingHorizontal: 16,
        marginBottom: 24,
      },

      mobileImage: {
        width: "100%",
        height: Math.min(width * 0.9 * 0.75 * 0.64, height * 0.32),
        resizeMode: "contain",
        marginBottom: 24,
      },

      mobileButtons: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 12.8,
        marginTop: 16,
      },

      mobileButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0f9336",
        paddingHorizontal: 19.2,
        borderRadius: 6.4,
        height: 38.4,
        minWidth: 112,
      },

      /* ==================== DESKTOP ==================== */
      desktopBalancedWrapper: {
        flex: 1,
        width: "100%",
        maxWidth: 1152,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
        paddingVertical: 64,
      },
      desktopContent: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        flexDirection: "column",
      },

      desktopTitle: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 30.4,
        lineHeight: 43.2,
        textAlign: "left",
        textShadowColor: "rgba(0,0,0,0.8)",
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
        includeFontPadding: false,
        marginBottom: 32,
        maxWidth: 720,
        flexShrink: 0,
      },

      desktopButtonsRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 25.6,
        marginBottom: 48,
        marginTop: 28,
        top: 10,
      },
      desktopButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0f9336",
        paddingHorizontal: 28.8,
        borderRadius: 9.6,
        height: 44.8,
        minWidth: 160,
      },

      desktopImage: {
        width: Math.min(460.8, width * 0.4),
        height: Math.min(307.2, height * 0.4),
        resizeMode: "contain",
      },

      buttonText: {
        color: "#fff",
        fontSize: 14.4,
        fontWeight: "bold",
        textTransform: "uppercase",
        includeFontPadding: false,
        textAlignVertical: "center",
        lineHeight: 17.6,
        marginLeft: 6.4,
      },

      buttonIcon: { marginRight: 0 },
    });
  }, [width, height, isMobile, isDesktop]);

  return (
    <Layout>
      <SafeAreaView style={{ flex: 1, width: "100%" }}>
        <LinearGradient
          colors={["#000000", "#1a1a1a", "#ffffff"]}
          style={styles.container}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentInsetAdjustmentBehavior="never"
          >
            <View style={styles.contentWrapper}>
              {/* ==================== MOBILE ==================== */}
              {isMobile ? (
                <View style={styles.mobileHero}>
                  <Text style={styles.mobileTitle}>
                    Finding and maintaining your perfect used car
                  </Text>

                  <Image
                    source={require("../assets/images/homecar.png")}
                    style={styles.mobileImage}
                  />

                  <View style={styles.mobileButtons}>
                    <TouchableOpacity
                      style={styles.mobileButton}
                      onPress={() => router.push("/join")}
                    >
                      <Ionicons name="mail" size={17.6} color="white" />
                      <Text style={styles.buttonText}>Join</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.mobileButton}
                      onPress={() => router.push("/about")}
                    >
                      <Ionicons
                        name="information-circle"
                        size={17.6}
                        color="white"
                      />
                      <Text style={styles.buttonText}>About</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                /* ==================== DESKTOP – FULLY RESPONSIVE ==================== */
                <View style={styles.desktopBalancedWrapper}>
                  <View style={styles.desktopContent}>
                    <Text style={styles.desktopTitle}>
                      Finding and maintaining your perfect used car
                    </Text>

                    <Image
                      source={require("../assets/images/homecar.png")}
                      style={styles.desktopImage}
                    />

                    <View style={styles.desktopButtonsRow}>
                      <TouchableOpacity
                        style={styles.desktopButton}
                        onPress={() => router.push("/join")}
                      >
                        <Ionicons name="mail" size={20.8} color="white" />
                        <Text style={styles.buttonText}>Join</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.desktopButton}
                        onPress={() => router.push("/about")}
                      >
                        <Ionicons
                          name="information-circle"
                          size={20.8}
                          color="white"
                        />
                        <Text style={styles.buttonText}>About</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </Layout>
  );
}
