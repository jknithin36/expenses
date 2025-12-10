import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import BackButton from "@/components/BackButton";
import Header from "@/components/Header";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors } from "@/constants/theme";
import { useAuth } from "@/context/authContext";
import { accountOptionType } from "@/types";

import { auth } from "@/config/firebase";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import {
  ArticleIcon,
  BellIcon,
  CaretRightIcon,
  ChatCircleTextIcon,
  GearIcon,
  InfoIcon,
  PencilSimpleLineIcon,
  PersonIcon,
  ShieldCheckIcon,
  SignOutIcon,
  UserIcon,
} from "phosphor-react-native";

type ProfileOption = accountOptionType & {
  subtitle?: string;
};

const primaryOptions: ProfileOption[] = [
  {
    title: "Address Book",
    subtitle: "Manage your saved addresses",
    icon: <UserIcon size={20} color={colors.primary} />,
    bgColor: colors.white,
    routeName: "",
  },
  {
    title: "Language",
    subtitle: "English",
    icon: <ChatCircleTextIcon size={20} color={colors.primary} />,
    bgColor: colors.white,
    routeName: "",
  },
  {
    title: "Notifications",
    subtitle: "Push, email, and more",
    icon: <BellIcon size={20} color={colors.primary} />,
    bgColor: colors.white,
    routeName: "",
  },
];

const supportOptions: ProfileOption[] = [
  {
    title: "Contact Us",
    subtitle: "We’d love to hear from you",
    icon: <ChatCircleTextIcon size={20} color={colors.neutral700} />,
    bgColor: colors.white,
    routeName: "",
  },
  {
    title: "Get Help",
    subtitle: "FAQs and support",
    icon: <InfoIcon size={20} color={colors.neutral700} />,
    bgColor: colors.white,
    routeName: "",
  },
  {
    title: "Privacy Policy",
    icon: <ShieldCheckIcon size={20} color={colors.neutral700} />,
    bgColor: colors.white,
    routeName: "",
  },
  {
    title: "Terms & Conditions",
    icon: <ArticleIcon size={20} color={colors.neutral700} />,
    bgColor: colors.white,
    routeName: "",
  },
];

const Profile = () => {
  const { user } = useAuth();

  const router = useRouter();

  const handleOptionPress = (item: ProfileOption) => {
    if (item.routeName) {
      router.push(item.routeName);
    } else {
      console.log(item.routeName, "Clicked");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const renderOptionRow = (
    item: ProfileOption,
    index: number,
    array: ProfileOption[]
  ) => (
    <TouchableOpacity
      key={item.title}
      style={[styles.row, index !== array.length - 1 && styles.rowDivider]}
      activeOpacity={0.8}
      onPress={() => handleOptionPress(item)}
    >
      <View style={styles.rowLeft}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: item.bgColor,
            },
          ]}
        >
          {item.icon}
        </View>
        <View>
          <Typo size={14} fontWeight="500" color={colors.text}>
            {item.title}
          </Typo>
          {item.subtitle && (
            <Typo
              size={11}
              color={colors.neutral500}
              style={styles.subtitleText}
            >
              {item.subtitle}
            </Typo>
          )}
        </View>
      </View>

      <CaretRightIcon size={16} color={colors.neutral400} />
    </TouchableOpacity>
  );

  const SettingsIcon = (
    <TouchableOpacity
      onPress={() => console.log("Settings pressed")}
      style={styles.headerIconTouch}
    >
      <GearIcon size={24} color={colors.text} />
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper style={styles.screen}>
      <Header
        title="Profile"
        leftIcon={<BackButton />}
        rightIcon={SettingsIcon}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileCard}>
          <View style={styles.profileLeft}>
            <View style={styles.avatarWrapper}>
              {user?.image ? (
                <Image source={{ uri: user.image }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarFallback}>
                  <PersonIcon size={28} color={colors.white} />
                </View>
              )}
            </View>

            <View>
              <Typo size={16} fontWeight="600" color={colors.text}>
                {user?.name || "Nithin"}
              </Typo>
              <Typo size={13} color={colors.neutral500}>
                {user?.email || "nithin@gmail.com"}
              </Typo>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.editButton}
            onPress={() => router.push("/(modal)/profileModal")}
          >
            <PencilSimpleLineIcon size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>{primaryOptions.map(renderOptionRow)}</View>

        <View style={styles.card}>{supportOptions.map(renderOptionRow)}</View>

        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={handleLogout}
        >
          <SignOutIcon size={20} color={"red"} weight="bold" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          {`Pace © ${new Date().getFullYear()}. All rights reserved`}
        </Text>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.neutral50,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    paddingTop: 8,
  },

  headerIconTouch: {
    padding: 8,
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.white,
    marginTop: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,
  },

  profileLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatarWrapper: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.neutral100,
  },

  avatar: {
    width: "100%",
    height: "100%",
  },

  avatarFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.black,
  },

  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral100,
  },

  card: {
    borderRadius: 16,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.neutral100,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral200,
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  subtitleText: {
    marginTop: 2,
  },

  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    marginTop: 10,
    marginBottom: 16,
  },

  logoutText: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: "600",
    color: "red",
  },

  footerText: {
    textAlign: "center",
    fontSize: 11,
    color: colors.neutral400,
    marginTop: 4,
    marginBottom: 4,
  },
});

export default Profile;
