import Typo from "@/components/Typo";
import { colors, spacingY } from "@/constants/theme";
import { LoadingProps } from "@/types";
import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

const Loading: React.FC<LoadingProps> = ({
  fullScreen = true,
  message,
  containerStyle,
  color,
  size = "large",
  ...rest
}) => {
  return (
    <View
      style={[fullScreen ? styles.fullScreen : styles.inline, containerStyle]}
    >
      <ActivityIndicator
        size={size}
        color={color || colors.primary}
        {...rest}
      />

      {message ? (
        <Typo
          size={14}
          fontWeight="400"
          color={colors.textLight}
          style={styles.message}
        >
          {message}
        </Typo>
      ) : null}
    </View>
  );
};

export default Loading;

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: colors.neutral50,
    alignItems: "center",
    justifyContent: "center",
  },
  inline: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    marginTop: spacingY._10,
  },
});
