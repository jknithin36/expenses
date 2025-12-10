import { colors } from "@/constants/theme";
import { TypoProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import React from "react";
import { Text, TextStyle } from "react-native";

const getFontFamily = (fontWeight: string): TextStyle["fontFamily"] => {
  switch (fontWeight) {
    case "700":
      return "Roboto-Bold";
    case "500":
      return "Roboto-Medium";
    case "400":
    default:
      return "Roboto-Regular";
  }
};

const Typo = ({
  size,
  color = colors.text,
  fontWeight = "400",
  children,
  style,
  textProps,
}: TypoProps) => {
  const customFontFamily = getFontFamily(String(fontWeight));

  const finalTextStyle: TextStyle = {
    fontSize: size ? verticalScale(size) : verticalScale(16),
    color,
    fontFamily: customFontFamily,
  };

  return (
    <Text style={[finalTextStyle, style]} {...textProps}>
      {children}
    </Text>
  );
};

export default Typo;
