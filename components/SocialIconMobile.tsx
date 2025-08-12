"use client";
import {
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Divider } from '@rneui/themed';
import React from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  Image,
  Text,
  
} from "react-native";

export default function SocialIcons() {
  const { width } = useWindowDimensions();

  const isVerySmall = width < 350;
  const isSmall = width < 400;
  const isMedium = width < 768;
  const isDesktop = width >= 768;

  // Adjust icon size based on screen width
  const iconSize = isVerySmall ? 20 : isSmall ? 22 : isDesktop ? 28 : 24;
  // Adjust icon spacing based on screen width
  const iconGap = isVerySmall ? 16 : isSmall ? 20 : isDesktop ? 32 : 24;

  return (
    <View style={styles.container}>
      <View style={[styles.socialRow, { gap: iconGap }]}>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL(
              "https://www.facebook.com/profile.php?id=61575726727732"
            )
          }
        >
          <FontAwesome name="facebook" size={iconSize} color="blue" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL("https://www.instagram.com/weels.usa/")
          }
        >
          <FontAwesome name="instagram" size={iconSize} color="#E4405F" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://www.tiktok.com/@weels045")}
        >
          <FontAwesome5 name="tiktok" size={iconSize} color="black" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() =>
            Linking.openURL("https://www.youtube.com/@weels-usa-w2w")
          }
        >
          <MaterialCommunityIcons name="youtube" size={iconSize} color="red" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://x.com/weels_usa")}
        >
          <FontAwesome6 name="square-x-twitter" size={iconSize} color="black" />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={() => Linking.openURL("https://www.pinterest.com/weels734")}
        >
          <MaterialCommunityIcons
            name="pinterest"
            size={iconSize}
            color="red"
          />
        </Pressable>
        
      </View>
{/* <Divider width={1.3} color="black"/>
        <View style={styles.logoAndTextContainer}>
                    <Image 
                      source={require("../assets/images/weelzLogo.png")} 
                      style={styles.logo}
                      resizeMode="contain"
                    />
                    <Text style={styles.weelsText}>Weels</Text>
                  </View> */}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#f9f9f9", // Slightly different background
    paddingVertical: 12,
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  iconButton: {
    padding: 8,
  },
  logoAndTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 0,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 0,
    marginVertical: 5,
  },
  weelsText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginVertical: 5,
  },
});
