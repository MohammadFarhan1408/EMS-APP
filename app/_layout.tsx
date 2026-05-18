import Toast from "@/components/ui/Toast";
import AppProvider from "@/providers/AppProvider";
import { useAuthStore } from "@/store/authStore";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import styled from "styled-components/native";

const RootShell = styled(GestureHandlerRootView)`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  flex: 1;
`;

const RootLayout = () => {
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return (
    <AppProvider>
      <RootShell>
        <Content>
          <Slot />
          <Toast />
          <StatusBar style="auto" />
        </Content>
      </RootShell>
    </AppProvider>
  );
};

export default RootLayout;
