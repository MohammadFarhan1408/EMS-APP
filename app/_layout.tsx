import Toast from "@/components/ui/Toast";
import AppProvider from "@/providers/AppProvider";
import { useAuthStore } from "@/store/authStore";
import { Slot, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import styled from "styled-components/native";

const RootShell = styled(GestureHandlerRootView)`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  flex: 1;
`;

const Loader = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const RootLayout = () => {
  const router = useRouter();
  const pathname = usePathname();

  const restoreSession = useAuthStore((state) => state.restoreSession);

  const user = useAuthStore((state) => state.user);

  const isReady = useAuthStore((state) => state.isReady);

  useEffect(() => {
    restoreSession();
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const inAuthGroup =
      pathname.startsWith("/login") || pathname.startsWith("/forgot-password");

    if (!user && !inAuthGroup) {
      router.replace("/login");
    }

    if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, isReady, pathname]);

  if (!isReady) {
    return (
      <AppProvider>
        <RootShell>
          <Loader>
            <ActivityIndicator size="large" color="#4F46E5" />
          </Loader>
        </RootShell>
      </AppProvider>
    );
  }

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
