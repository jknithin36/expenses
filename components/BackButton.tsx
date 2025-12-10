import { useRouter } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { BackButtonProps } from "@/types";

const BackButton = ({ style, iconSize = 24 }: BackButtonProps) => {
  const router = useRouter();

  const handlePress = () => {
    router.back();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[styles.button, style]}
      activeOpacity={0.7}
      hitSlop={8}
    >
      <CaretLeftIcon size={iconSize} color={colors.text} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: spacingX._35,
    height: spacingY._35,
    borderRadius: radius._20 ?? 999,
    backgroundColor: colors.neutral100,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default BackButton;
