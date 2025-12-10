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
import { useAuth } from "@/context/authContext";
import { useRouter } from "expo-router";
import { EnvelopeSimpleIcon, LockIcon } from "phosphor-react-native";

const Login = () => {
  // State and Refs
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const [isLoading, setIsLoading] = useState(false);

  const { login: loginUser } = useAuth();
  const router = useRouter();

  const handleConnect = async () => {
    if (!emailRef.current || !passwordRef.current) {
      Alert.alert("Login", "Please Enter a Valid Values");
    }

    setIsLoading(true);
    const res = await loginUser(emailRef.current, passwordRef.current);
    setIsLoading(false);
    if (!res.success) {
      Alert.alert("Login Failed:", res.msg);
    }
  };

  const handleGoogle = () => {
    // TODO: Google sign in
  };

  const handleApple = () => {
    // TODO: Apple sign in
  };

  // --- NEW: Handle Sign Up Press ---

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
          Sign In
        </Typo>

        <Typo
          fontWeight="400"
          size={16}
          color={colors.textLight}
          style={styles.description}
        >
          Welcome back! Please enter your details to log in.
        </Typo>

        {/* Email Input */}
        <Input
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
          icon={<EnvelopeSimpleIcon size={22} color={colors.neutral400} />}
          containerStyle={styles.inputContainer}
          onChangeText={(text) => (emailRef.current = text)}
        />

        {/* Password Input */}
        <Input
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          icon={<LockIcon size={22} color={colors.neutral400} />}
          containerStyle={styles.inputContainer}
          onChangeText={(text) => (passwordRef.current = text)}
        />

        {/* Forgot Password Link - Clear Actionable Text */}
        <TouchableOpacity style={styles.forgotPasswordButton}>
          <Typo
            fontWeight="600"
            size={14}
            color={colors.primary}
            style={styles.forgotPasswordText}
          >
            Forgot Password?
          </Typo>
        </TouchableOpacity>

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
              Continue
            </Typo>
          )}
        </Button>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Typo size={14} color={colors.textLight} fontWeight="500">
            OR
          </Typo>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Sign-in Buttons - Stacked and Full-Width */}
        {/* Google Sign-in */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.socialButton, { marginBottom: spacingY._15 }]}
          onPress={handleGoogle}
          disabled={isLoading}
        >
          <Image source={GoogleIcon} style={styles.socialIcon} />
          <Typo size={16} fontWeight="600" style={styles.socialText}>
            Sign in with Google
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
            Sign in with Apple
          </Typo>
        </TouchableOpacity>

        {/* Footer Link - NOW PRESSABLE */}
        <View style={styles.footerSpacer} />
        <TouchableOpacity
          onPress={() => router.navigate("/(auth)/signup")}
          disabled={isLoading}
        >
          <Typo size={14} color={colors.textLight} style={styles.footerNote}>
            Don&apos;t have an account?{" "}
            <Typo size={14} fontWeight="700" color={colors.primary}>
              Sign Up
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
    marginBottom: spacingY._15,
  },
  forgotPasswordButton: {
    alignSelf: "flex-end",
    marginTop: spacingY._5,
    marginBottom: spacingY._40,
  },
  forgotPasswordText: {
    // styles are on the Typo component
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

export default Login;
