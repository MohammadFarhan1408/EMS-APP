import { useAuthStore } from "@/store/authStore";
import { Tabs } from "expo-router";
// import { useEffect } from "react";
import { ActivityIndicator } from "react-native";
import styled from "styled-components/native";

const Loader = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.background};
`;

const TabLayout = () => {
  //   const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isReady = useAuthStore((state) => state.isReady);

  //   useEffect(() => {
  //     if (isReady && !user) {
  //       router.replace("/login");
  //     }
  //   }, [isReady, user, router]);

  if (!isReady || !user) {
    return (
      <Loader>
        <ActivityIndicator size="large" color="#4F46E5" />
      </Loader>
    );
  }

  return <Tabs screenOptions={{ headerShown: false }} />;
};

export default TabLayout;
