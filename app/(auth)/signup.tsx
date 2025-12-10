import React, { useRef, useState } from "react";
import { Alert, Image, StyleSheet, TouchableOpacity, View } from "react-native";

import AppleIcon from "@/assets/icons/apple.png";
import GoogleIcon from "@/assets/icons/google.png";

import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/Input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { useRouter } from "expo-router";
// Corrected Icon Imports for Name, Email, and Password
import { useAuth } from "@/context/authContext";
import { EnvelopeSimpleIcon, LockIcon, User } from "phosphor-react-native";

const SignUp = () => {
  // --- REFACTORED STATE AND REFS FOR SIGN UP ---
  const nameRef = useRef("");
  const emailRef = useRef(""); // Use emailRef for email input
  const passwordRef = useRef("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const { register: registerUser } = useAuth();

  const handleConnect = async () => {
    if (!nameRef.current || !emailRef.current || !passwordRef.current) {
      Alert.alert("Registration", "Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    const res = await registerUser(
      emailRef.current,
      passwordRef.current,
      nameRef.current
    );

    setIsLoading(false);

    console.log("Register result", res);

    if (!res.success) {
      Alert.alert("Sign up failed", res.msg);
    }
  };

  const handleGoogle = () => {
    // TODO: Google sign up
  };

  const handleApple = () => {
    // TODO: Apple sign up
  };

  // --- NEW: Handler to navigate back to Login ---
  const handleLoginNavigation = () => {
    router.navigate("/(auth)/login"); // Assuming your login route is /login
  };
  // ---------------------------------------------

  return (
    <ScreenWrapper style={styles.screen}>
      <View style={styles.container}>
        {/* Back Button */}
        <BackButton style={styles.backButton} />

        {/* Title & Subtitle */}
        <Typo
          fontWeight="700"
          size={32}
          color={colors.text}
          style={styles.title}
        >
          Create Your Account
        </Typo>

        <Typo
          fontWeight="400"
          size={16}
          color={colors.textLight}
          style={styles.description}
        >
          Enter your details below to get started.
        </Typo>

        {/* 1. Name Input */}
        <Input
          placeholder="Full Name"
          keyboardType="default"
          autoCapitalize="words"
          icon={<User size={22} color={colors.neutral400} />} // Use User Icon
          containerStyle={styles.inputContainer}
          onChangeText={(text) => (nameRef.current = text)} // Correct ref assignment
        />

        {/* 2. Email Input */}
        <Input
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
          icon={<EnvelopeSimpleIcon size={22} color={colors.neutral400} />}
          containerStyle={styles.inputContainer}
          onChangeText={(text) => (emailRef.current = text)} // Correct ref assignment
        />

        {/* 3. Password Input */}
        <Input
          placeholder="Password (min 6 characters)"
          secureTextEntry
          autoCapitalize="none"
          icon={<LockIcon size={22} color={colors.neutral400} />}
          containerStyle={styles.inputContainer}
          onChangeText={(text) => (passwordRef.current = text)}
        />

        {/* REMOVED: Forgot Password Link (Not appropriate for Sign Up) */}
        <View style={styles.spacerAfterInputs} />

        {/* Primary Button - Connect */}
        <Button
          style={styles.primaryButton}
          onPress={handleConnect}
          disabled={isLoading}
        >
          {isLoading ? (
            <Typo color={colors.white} fontWeight="700" size={18}>
              Loading...
            </Typo>
          ) : (
            <Typo color={colors.white} fontWeight="700" size={18}>
              Sign Up
            </Typo>
          )}
        </Button>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Typo size={14} color={colors.textLight} fontWeight="500">
            OR SIGN UP WITH
          </Typo>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Sign-up Buttons - Stacked and Full-Width */}
        {/* Google Sign-in */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.socialButton, { marginBottom: spacingY._15 }]}
          onPress={handleGoogle}
          disabled={isLoading}
        >
          <Image source={GoogleIcon} style={styles.socialIcon} />
          <Typo size={16} fontWeight="600" style={styles.socialText}>
            Sign up with Google
          </Typo>
        </TouchableOpacity>

        {/* Apple Sign-in */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.socialButton}
          onPress={handleApple}
          disabled={isLoading}
        >
          <Image source={AppleIcon} style={styles.socialIcon} />
          <Typo size={16} fontWeight="600" style={styles.socialText}>
            Sign up with Apple
          </Typo>
        </TouchableOpacity>

        {/* Footer Link - Navigate to Login */}
        <View style={styles.footerSpacer} />
        <TouchableOpacity onPress={handleLoginNavigation} disabled={isLoading}>
          <Typo size={14} color={colors.textLight} style={styles.footerNote}>
            Already have an account?{" "}
            <Typo size={14} fontWeight="700" color={colors.primary}>
              Log In
            </Typo>
          </Typo>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral100,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacingX._25,
    paddingTop: spacingY._50,
    paddingBottom: spacingY._30,
  },
  backButton: {
    marginBottom: spacingY._30,
  },
  title: {
    marginBottom: spacingY._10,
  },
  description: {
    marginBottom: spacingY._40,
    lineHeight: 22,
  },
  inputContainer: {
    borderRadius: radius._15,
    borderWidth: 1,
    borderColor: colors.neutral300,
    backgroundColor: colors.white,
    paddingHorizontal: spacingX._15,
    paddingVertical: spacingY._12,
    marginBottom: spacingY._15, // Consistent spacing between all three inputs
  },
  // Replaced forgotPasswordButton with a fixed spacer for better layout control
  spacerAfterInputs: {
    height: spacingY._40, // Match the margin used before the primary button
  },
  primaryButton: {
    width: "100%",
    borderRadius: radius._15,
    backgroundColor: colors.primary,
    paddingVertical: spacingY._20,
    alignItems: "center",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacingY._30,
    marginTop: spacingY._30,
    columnGap: spacingX._10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.neutral300,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius._15,
    borderWidth: 1,
    borderColor: colors.neutral300,
    backgroundColor: colors.white,
    paddingVertical: spacingY._15,
    columnGap: spacingX._10,
  },
  socialIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  socialText: {
    color: colors.text,
  },
  footerSpacer: {
    flex: 1,
  },
  footerNote: {
    textAlign: "center",
    paddingTop: spacingY._20,
    lineHeight: 20,
  },
});

export default SignUp;
