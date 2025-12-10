import Loading from "@/components/Loading";
import { colors, radius, spacingY } from "@/constants/theme";
import { CustomButtonProps } from "@/types";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const Button = ({
  onPress,
  style,
  children,
  loading = false,
  disabled = false,
  ...rest
}: CustomButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[styles.button, isDisabled && styles.disabled, style]}
      {...rest}
    >
      {loading ? (
        <Loading
          fullScreen={false}
          size="small"
          color={colors.white}
          containerStyle={styles.loader}
        />
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacingY._15,
    borderRadius: radius._12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
  },
  disabled: {
    opacity: 0.5,
  },
  loader: {
    paddingVertical: 0,
  },
});
