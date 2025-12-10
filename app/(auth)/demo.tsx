import { ResizeMode, Video } from "expo-av";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DemoVideoScreen = () => {
  const videoRef = useRef<Video | null>(null);
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Go Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Video
        ref={videoRef}
        source={require("../../assets/videos/demo.mp4")}
        style={styles.video}
        useNativeControls
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
        isLooping
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  video: {
    width: "100%",
    height: "100%",
  },

  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },

  backText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default DemoVideoScreen;
