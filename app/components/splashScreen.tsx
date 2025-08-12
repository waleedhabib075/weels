// import React, { useEffect, useRef } from "react";
// import { Animated, StyleSheet, View } from "react-native";
// import { createThemedStyles, useTheme } from "../../hooks/useTheme";

// const SplashScreen = ({ onAnimationEnd }: { onAnimationEnd: () => void }) => {
//   const { theme } = useTheme();
//   const styles = useStyles();
//   const logoPosition = useRef(new Animated.Value(0)).current; // Controls logo position
//   const logoOpacity = useRef(new Animated.Value(0)).current; // Controls logo opacity

//   useEffect(() => {
//     // First fade in the logo
//     Animated.timing(logoOpacity, {
//       toValue: 1,
//       duration: 500,
//       useNativeDriver: true,
//     }).start();

//     // After a short delay, move the logo upward
//     setTimeout(() => {
//       Animated.timing(logoPosition, {
//         toValue: -150, // Move logo up
//         duration: theme.animation.normal,
//         useNativeDriver: true,
//       }).start(() => {
//         // After animation completes, trigger the callback
//         setTimeout(onAnimationEnd, 500);
//       });
//     }, 1000);
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Animated.Image
//         source={require("../../assets/images/lamboo.png")}
//         style={[
//           styles.logo,
//           {
//             opacity: logoOpacity,
//             transform: [{ translateY: logoPosition }],
//           },
//         ]}
//       />
//     </View>
//   );
// };

// const useStyles = createThemedStyles((theme) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: "black",
//       justifyContent: "center",
//       alignItems: "center",
//     },
//     logo: {
//       width: 250,
//       height: 100,
//       resizeMode: "contain",
//       marginTop: theme.spacing.xl,
//     },
//   })
// );

// export default SplashScreen;
