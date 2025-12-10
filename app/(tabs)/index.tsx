import ScreenWrapper from "@/components/ScreenWrapper";
import { useAuth } from "@/context/authContext";
import React from "react";
import { Text } from "react-native";

const Index = () => {
  const { user } = useAuth();

  console.log(user);

  return (
    <ScreenWrapper>
      <Text>hey</Text>
    </ScreenWrapper>
  );
};

export default Index;
