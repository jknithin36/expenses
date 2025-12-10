import { colors } from "@/constants/theme";
import { HeaderProps } from "@/types";
import React from "react";
import { StyleSheet, View } from "react-native";
import Typo from "./Typo";

const Header = ({ title = "", leftIcon, rightIcon, style }: HeaderProps) => {
  return (
    <View style={[styles.container, style]}>
      {/* 1. Left Icon Area */}
      {/* We use a consistent wrapper size even if the icon is null for alignment */}
      <View style={styles.iconWrapper}>{leftIcon}</View>

      {/* 2. Title */}
      <Typo size={20} fontWeight="600" style={styles.title}>
        {title}
      </Typo>

      {/* 3. Right Icon Area */}
      {/* We use the same wrapper size as the left icon to balance the title position */}
      <View style={styles.iconWrapper}>{rightIcon}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth, // Using hairlineWidth for a cleaner line
    borderColor: colors.neutral200, // A slightly darker neutral for better visibility
  },

  iconWrapper: {
    // Standard size for both left and right icons to ensure the title is perfectly centered.
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    flex: 1, // Takes up all available space between the icon wrappers
    textAlign: "center",
    color: colors.text,
  },
});

export default Header;
