"use client";
import Layout from "@/components/layout";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Image,
  ImageStyle,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  scrollContent: ViewStyle;
  contentWrapper: ViewStyle;
  textSection: ViewStyle;
  titleText: TextStyle;
  imageSection: ViewStyle;
  carImage: ImageStyle;
  buttonContainer: ViewStyle;
  button: ViewStyle;
  buttonText: TextStyle;
}

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const isVerySmall = height < 600;
  const isSmallHeight = height < 700;

  const styles = useMemo(
    (): Styles =>
      StyleSheet.create<Styles>({
        container: {
          flex: 1,
          width: "100%",
        },
        scrollContent: {
          flexGrow: 1,
          width: "100%",
          paddingBottom: 80,
        },
        contentWrapper: {
          flex: 1,
          width: "100%",
          padding: width < 640 ? 12 : width < 1024 ? 20 : 32,
          justifyContent: "flex-start",
        },
        textSection: {
          width: "100%",
          paddingTop: isVerySmall
            ? height * 0.12
            : isSmallHeight
              ? height * 0.15
              : height * 0.18,
          paddingBottom: isVerySmall ? 8 : 16,
          alignItems: "center", // ✅ Left aligned
          paddingHorizontal: 16,
        },
        titleText: {
          color: "#ffffff",
          fontWeight: "700",
          fontSize:
            width >= 1280
              ? 40
              : width >= 1024
                ? 36
                : width >= 768
                  ? 28
                  : width >= 640
                    ? 22
                    : isVerySmall
                      ? 16
                      : 18,
          lineHeight:
            width >= 1280
              ? 56
              : width >= 1024
                ? 44
                : width >= 768
                  ? 36
                  : width >= 640
                    ? 28
                    : isVerySmall
                      ? 22
                      : 24,
          textAlign: "left", // ✅ Left aligned
          textShadowColor: "rgba(0, 0, 0, 0.8)",
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 8,
          maxWidth: "90%",
        },
        imageSection: {
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: isVerySmall ? 8 : isSmallHeight ? 12 : 20,
          marginTop: isVerySmall ? 4 : 8,
        },
        carImage: {
          width:
            width >= 1280
              ? "50%"
              : width >= 1024
                ? "60%"
                : width >= 768
                  ? "70%"
                  : "85%",
          height: undefined,
          aspectRatio: 1.5,
          maxWidth: 600,
          maxHeight: isVerySmall
            ? height * 0.25
            : isSmallHeight
              ? height * 0.28
              : height * 0.32,
        },
        buttonContainer: {
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: width < 640 ? 15 : 24, // was 10/16 → now 15/24
          paddingHorizontal: 20,
          marginTop: isVerySmall ? 12 : 24, // was 8/16 → now bigger
          marginBottom: isVerySmall ? 18 : 30, // was 12/20 → now bigger
          flexWrap: "wrap",
          width: "100%",
        },

        button: {
          backgroundColor: "#5c40f7", // custom button color
          paddingVertical: isVerySmall ? 8 : 12,
          paddingHorizontal: width < 640 ? 14 : 20,
          borderRadius: 10,
          minWidth: width < 640 ? 100 : 140,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 3,
        },
        buttonText: {
          color: "#fff",
          fontSize: width < 640 ? 14 : 16,
          fontWeight: "600",
        },
      }),
    [width, height, isVerySmall, isSmallHeight]
  );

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
          >
            <View style={styles.contentWrapper}>
              <View style={styles.textSection}>
                <Text style={styles.titleText}>
                  Finding and maintaining{"\n"}your perfect used car
                </Text>
              </View>

              <View style={styles.imageSection}>
                <Image
                  source={require("../assets/images/homecar.png")}
                  style={styles.carImage}
                  resizeMode="contain"
                />
              </View>

              {/* ✅ Buttons under text & image */}
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/join")}
                >
                  <Text style={styles.buttonText}>Join</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/about")}
                >
                  <Text style={styles.buttonText}>About</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </Layout>
  );
}
