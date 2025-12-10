import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { useRouter } from "expo-router";

const WelcomeScreen = () => {
  const router = useRouter();
  const handleGetStarted = () => {
    router.push("/(auth)/login");
  };

  return (
    <ScreenWrapper style={styles.container}>
      <Animated.View entering={FadeIn.duration(500)} style={styles.inner}>
        {/* HEADER: app name + demo label */}
        <Animated.View
          entering={FadeInUp.delay(50).duration(450)}
          style={styles.header}
        >
          <Typo fontWeight="700" size={22} style={styles.appName}>
            Pace
          </Typo>
          <TouchableOpacity onPress={() => router.push("/demo")}>
            <Typo fontWeight="400" size={14} style={styles.demoText}>
              Demo
            </Typo>
          </TouchableOpacity>
        </Animated.View>

        {/* MIDDLE: glowing logo circle (no image, just shapes) */}
        <Animated.View
          entering={FadeInUp.delay(120).duration(500)}
          style={styles.center}
        >
          <View style={styles.glowCircle}>
            <View style={styles.innerCircle} />
          </View>
        </Animated.View>

        {/* BOTTOM: headline, body copy, CTA */}
        <Animated.View
          entering={FadeInUp.delay(220).duration(550)}
          style={styles.bottomBlock}
        >
          <View style={styles.textBlock}>
            <Typo fontWeight="800" size={48} style={styles.title}>
              Invest{"\n"}Smarter{"\n"}Every Day
            </Typo>

            <Typo
              fontWeight="400"
              size={14}
              style={styles.tagline}
              color={colors.textLight}
            >
              Track your portfolio, analyze companies, and make data-driven
              investment decisions.
            </Typo>
          </View>

          <View style={styles.actions}>
            <Button onPress={handleGetStarted} style={styles.primaryButton}>
              <Typo color={colors.white} fontWeight="800" size={16}>
                Get started
              </Typo>
            </Button>
          </View>
        </Animated.View>
      </Animated.View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Use theme neutral background for light mode
    backgroundColor: colors.neutral100,
  },
  inner: {
    flex: 1,
    paddingHorizontal: spacingX._25,
    paddingTop: spacingY._40,
    paddingBottom: spacingY._30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  appName: {
    color: colors.text,
  },
  demoText: {
    color: colors.textLight,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  glowCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: "center",
    justifyContent: "center",
    // subtle tinted background using theme text color
    backgroundColor: "rgba(15, 23, 42, 0.03)",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 12,
  },
  innerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  bottomBlock: {
    paddingBottom: spacingY._10,
    marginTop: "auto", // keeps text + button anchored near bottom
  },
  textBlock: {
    marginBottom: spacingY._25,
  },
  title: {
    color: colors.text,
    lineHeight: 54, // >= fontSize so text is not clipped
    letterSpacing: -0.5,
    marginBottom: spacingY._10,
  },
  tagline: {
    lineHeight: 20,
  },
  actions: {
    alignItems: "center",
  },
  primaryButton: {
    width: "100%",
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: spacingY._15,
    alignItems: "center",
    shadowColor: colors.neutral900,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
  },
});

export default WelcomeScreen;
