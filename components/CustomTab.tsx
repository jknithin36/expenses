import { colors } from "@/constants/theme";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  ChartPieSliceIcon,
  HouseIcon,
  UserIcon,
  WalletIcon,
} from "phosphor-react-native";
import React, { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated from "react-native-reanimated";

const TAB_HEIGHT = 70;
// Removed FAB_SIZE, FAB_TOP_OFFSET, and related constants
const BOTTOM_INSET = 20;

const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  const handlePress = useCallback(
    (routeName: string, isFocused: boolean) => {
      if (!isFocused) {
        navigation.navigate(routeName);
      }
    },
    [navigation]
  );

  const renderIcon = (index: number, isFocused: boolean) => {
    const color = isFocused ? colors.primary : "#B0B3BA";
    const weight = isFocused ? "fill" : "regular";

    switch (index) {
      case 0:
        return <HouseIcon size={24} color={color} weight={weight as any} />;
      case 1:
        return (
          <ChartPieSliceIcon size={24} color={color} weight={weight as any} />
        );
      case 3:
        return <WalletIcon size={24} color={color} weight={weight as any} />;
      case 4:
        return <UserIcon size={24} color={color} weight={weight as any} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.root}>
      {/* Main tab bar card */}
      <View style={styles.tabBarWrapper}>
        <View style={styles.tabBar}>
          {state.routes.map((route, index) => {
            // Index 2 is still skipped to keep the center empty space
            if (index === 2) return null;

            const isFocused = state.index === index;

            return (
              <TouchableOpacity
                key={route.key}
                onPress={() => handlePress(route.name, isFocused)}
                style={styles.tabButton}
                activeOpacity={0.8}
              >
                <Animated.View style={styles.iconWrapper}>
                  {renderIcon(index, isFocused)}
                </Animated.View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* REMOVED: Floating action button TouchableOpacity */}
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  root: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: BOTTOM_INSET,
    alignItems: "center",
    justifyContent: "flex-end",
  },

  tabBarWrapper: {
    width: "100%",
    alignItems: "center",
    paddingBottom: 8,
  },

  tabBar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    height: TAB_HEIGHT,
    width: "88%",
    borderRadius: 28,
    // Note: If you want the two left and two right tabs to take up equal space,
    // you might want to adjust paddingHorizontal and the number of tabs rendered.
    // However, keeping this layout ensures the empty space remains.
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 32,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 6,
  },

  tabButton: {
    flex: 1,
    alignItems: "center",
    // To ensure the remaining tabs spread out nicely, you can adjust flex
    // or padding here if the spacing looks uneven.
  },

  iconWrapper: {
    marginTop: 6,
  },

  // REMOVED: fab and fabText styles
});
