import { StyleSheet, ViewStyle, TextStyle, ImageStyle, Dimensions } from 'react-native';

// Utility functions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scale = Math.min(SCREEN_WIDTH / 375, 2);

export const scaleFont = (size: number) => {
  return Math.round(size * scale);
};

export const scalePadding = (size: number) => {
  return Math.round(size * scale);
};

export const heroStyles = StyleSheet.create({
  heroContainer: {
    width: "100%",
    minHeight: SCREEN_HEIGHT,
    paddingHorizontal: scalePadding(16),
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 0,
    paddingBottom: 0,
  } as ViewStyle,

  heroContentMobile: {
    width: "100%",
    maxWidth: 1200,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  } as ViewStyle,

  heroContentDesktop: {
    width: "100%",
    maxWidth: 1200,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  } as ViewStyle,

  heroTextMobile: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 30,
  } as ViewStyle,

  heroTextDesktop: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 40,
    marginBottom: 40,
  } as ViewStyle,

  heroHeadingMobile: {
    color: "#fff",
    fontSize: scaleFont(24),
    fontWeight: "700",
    textAlign: "center",
    lineHeight: scaleFont(28),
    marginBottom: 20,
    marginTop: 0,
    padding: 0,
  } as TextStyle,

  heroHeadingDesktop: {
    color: "#fff",
    fontSize: scaleFont(36),
    fontWeight: "700",
    textAlign: "center",
    lineHeight: scaleFont(44),
    marginBottom: 20,
    marginTop: 0,
    padding: 0,
  } as TextStyle,

  heroImageContainerMobile: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  } as ViewStyle,

  heroImageContainerDesktop: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  } as ViewStyle,

  heroImageMobile: {
    width: "100%",
    maxWidth: 600,
    height: 300,
    resizeMode: "contain",
  } as ImageStyle,

  heroImageDesktop: {
    width: '100%',
    maxWidth: 1000,
    height: 400,
    resizeMode: 'contain',
  } as ImageStyle,
});
