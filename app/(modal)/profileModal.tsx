import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Input from "@/components/Input";
import ModalWrapper from "@/components/ModalWrapper";
import Typo from "@/components/Typo";
import { useAuth } from "@/context/authContext";
import { updateUser } from "@/services/userService";
import { useRouter } from "expo-router";
import { PencilSimpleLineIcon } from "phosphor-react-native";

import * as ImagePicker from "expo-image-picker";

// Colors tuned to match your Profile screen
const COLORS = {
  screenBg: "#F9FAFB", // light grey background like Profile page
  cardBg: "#FFFFFF",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  accentBlue: "#007AFF",
  borderSoft: "#E5E7EB",
};

const AVATAR_SIZE = 80;

const ProfileModal = () => {
  const { user, updateUserData } = useAuth();

  const [userData, setUserData] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    city: user?.city || "",
    phone: user?.phone || "",
    currency: user?.currency || "",
    image:
      user?.image ||
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
  });

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const profilePhoto = userData.image;

  const handleChange = (field: keyof typeof userData) => (value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    console.log("Saving profile:", userData);

    let { name } = userData;

    if (!name.trim()) {
      Alert.alert("User, add your name to continue");
      return;
    }

    setLoading(true);
    const res = await updateUser(user?.uid as string, userData);

    setLoading(false);

    if (res.success) {
      // update user
      updateUserData(user?.uid as string);
      router.back();
    } else {
      Alert.alert("Name is Missing");
    }
    console.log(name);
  };

  const handleChangePhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All, // images + videos, same idea as your array
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setUserData((prev) => ({
        ...prev,
        image: result.assets[0].uri,
      }));
    }
  };

  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title="Update Profile"
          leftIcon={<BackButton />}
          style={styles.header}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top info card – visually close to your Profile header card */}
          <View style={styles.infoCard}>
            <View style={styles.infoLeft}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={handleChangePhoto}
                style={styles.avatarWrapper}
              >
                <Image source={{ uri: profilePhoto }} style={styles.avatar} />
                <View style={styles.avatarEdit}>
                  <PencilSimpleLineIcon
                    size={14}
                    color="#FFFFFF"
                    weight="bold"
                  />
                </View>
              </TouchableOpacity>

              <View style={styles.nameEmailWrapper}>
                <Typo
                  size={16}
                  fontWeight="700"
                  color={COLORS.textPrimary}
                  numberOfLines={1}
                >
                  {userData.name || "Your name"}
                </Typo>
                <Typo
                  size={13}
                  fontWeight="400"
                  color={COLORS.textSecondary}
                  numberOfLines={1}
                  style={{ marginTop: 4 }}
                >
                  {user?.email}
                </Typo>
              </View>
            </View>
          </View>

          {/* Fields */}
          <View style={styles.formSection}>
            <View style={styles.field}>
              <Typo
                size={14}
                fontWeight="600"
                color={COLORS.textPrimary}
                style={styles.label}
              >
                Name
              </Typo>
              <Input
                placeholder="Your name"
                value={userData.name}
                onChangeText={handleChange("name")}
              />
            </View>

            <View style={styles.field}>
              <Typo
                size={14}
                fontWeight="600"
                color={COLORS.textPrimary}
                style={styles.label}
              >
                Bio
              </Typo>
              <Input
                placeholder="Tell something about yourself"
                value={userData.bio}
                multiline
                numberOfLines={3}
                style={{ textAlignVertical: "top" }}
                onChangeText={handleChange("bio")}
              />
            </View>

            <View style={styles.field}>
              <Typo
                size={14}
                fontWeight="600"
                color={COLORS.textPrimary}
                style={styles.label}
              >
                City
              </Typo>
              <Input
                placeholder="Your city"
                value={userData.city}
                onChangeText={handleChange("city")}
              />
            </View>

            <View style={styles.field}>
              <Typo
                size={14}
                fontWeight="600"
                color={COLORS.textPrimary}
                style={styles.label}
              >
                Phone number
              </Typo>
              <Input
                placeholder="Your phone"
                value={userData.phone}
                keyboardType="phone-pad"
                onChangeText={handleChange("phone")}
              />
            </View>

            <View style={styles.field}>
              <Typo
                size={14}
                fontWeight="600"
                color={COLORS.textPrimary}
                style={styles.label}
              >
                Currency
              </Typo>
              <Input
                placeholder="USD, INR..."
                value={userData.currency}
                onChangeText={handleChange("currency")}
              />
            </View>
          </View>

          {/* Primary action button */}
          <View style={styles.buttonWrapper}>
            <Button style={styles.saveButton} onPress={handleSave}>
              <Typo size={16} fontWeight="700" color="#FFFFFF">
                {loading ? "Saving..." : "Save changes"}
              </Typo>
            </Button>
          </View>
        </ScrollView>
      </View>
    </ModalWrapper>
  );
};

export default ProfileModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBg,
  },
  header: {
    backgroundColor: COLORS.screenBg,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === "ios" ? 8 : 12,
    borderBottomWidth: 0,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },

  // top card
  infoCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrapper: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  avatarEdit: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.accentBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  nameEmailWrapper: {
    marginLeft: 16,
    flex: 1,
  },

  // form
  formSection: {
    marginBottom: 32,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 6,
  },

  // button
  buttonWrapper: {},
  saveButton: {
    backgroundColor: COLORS.accentBlue,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
  },
});
