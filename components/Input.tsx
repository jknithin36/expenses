import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { InputProps } from "@/types";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

const Input = (props: InputProps) => {
  const { containerStyle, inputStyle, icon, inputRef, ...rest } = props;

  return (
    <View style={[styles.container, containerStyle]}>
      {icon && <View style={styles.iconWrapper}>{icon}</View>}
      <TextInput
        ref={inputRef}
        style={[styles.input, inputStyle]}
        placeholderTextColor={colors.neutral400}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: radius._12,
    paddingHorizontal: spacingX._15,
    paddingVertical: spacingY._10,
    borderWidth: 1,
    borderColor: colors.neutral300,
  },
  iconWrapper: {
    marginRight: spacingX._10,
  },
  input: {
    flex: 1,
    color: colors.text,
  },
});

export default Input;
