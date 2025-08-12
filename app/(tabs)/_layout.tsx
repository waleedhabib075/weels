  import { Tabs, usePathname } from "expo-router";
  import React, { useEffect, useState } from "react";
  import { Dimensions, Keyboard, Platform, View } from "react-native";

  import { HapticTab } from "@/components/HapticTab";
  import { IconSymbol } from "@/components/ui/IconSymbol";
  import TabBarBackground from "@/components/ui/TabBarBackground";
  import { Colors } from "@/constants/Colors";
  import { useColorScheme } from "@/hooks/useColorScheme";
  import FontAwesome from "@expo/vector-icons/FontAwesome";

  import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
  // Import CustomBottomNavigation
  import CustomBottomNavigation from "../components/customBottomNavigation";

  const screenWidth = Dimensions.get("window").width;
  const TAB_BAR_WIDTH = screenWidth * 0.9; // 90% of screen width
  const TAB_BAR_MARGIN = (screenWidth - TAB_BAR_WIDTH) / 2; // Center the tab bar

  export default function TabLayout() {
    const colorScheme = useColorScheme();
    const pathname = usePathname();
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    // Handle keyboard visibility
    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener(
        "keyboardDidShow",
        () => {
          setKeyboardVisible(true);
        }
      );
      const keyboardDidHideListener = Keyboard.addListener(
        "keyboardDidHide",
        () => {
          setKeyboardVisible(false);
        }
      );

      return () => {
        keyboardDidHideListener.remove();
        keyboardDidShowListener.remove();
      };
    }, []);

    const shouldHideTabs = ["/login", "/signup", "/questionaire"].includes(
      pathname
    );

    // Use our custom navigation instead
    if (!shouldHideTabs) {
      return (
        <View style={{ flex: 1 }}>
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarStyle: { display: "none" }, // Hide default tab bar
            }}
          >
            <Tabs.Screen
              name="home"
              options={{
                title: "Home",
              }}
            />
            <Tabs.Screen
              name="deals"
              options={{
                title: "Deals",
              }}
            />
            <Tabs.Screen
              name="search"
              options={{
                title: "Search",
              }}
            />
            <Tabs.Screen
              name="repair"
              options={{
                title: "Repair",
              }}
            />
            <Tabs.Screen
              name="profile"
              options={{
                title: "Profile",
              }}
            />
            <Tabs.Screen
              name="blog"
              options={{
                title: "Blog",
              }}
            />
            <Tabs.Screen
              name="mycar"
              options={{
                title: "My Car",
              }}
            />
            <Tabs.Screen
              name="SearchScreen"
              options={{
                title: "Search",
              }}
            />
          </Tabs>
          {/* Only show navigation when keyboard is not visible on Android */}
          {!(Platform.OS === "android" && isKeyboardVisible) && (
            <CustomBottomNavigation />
          )}
        </View>
      );
    }

    // Original tab layout for screens where tabs should be hidden
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: { display: "none" }, // Always hide the default tabs
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <FontAwesome name="home" size={24} color="black" />
            ),
          }}
        />
        <Tabs.Screen
          name="deals"
          options={{
            title: "Deals",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="local-offer" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="person.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="blog"
          options={{
            title: "Blog",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="blog" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="mycar"
          options={{
            title: "My Car",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="car.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="support"
          options={{
            title: "Support",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="chat" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="person.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="blog"
          options={{
            title: "Blog",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="blog" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="mycar"
          options={{
            title: "My Car",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="car.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="support"
          options={{
            title: "Support",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="bubble" color={color} />
            ),
          }}
        />
      </Tabs>
    );
  }
