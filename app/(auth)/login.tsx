import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof schema>;

const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  padding: 24px;
`;

const Title = styled.Text`
  font-size: 32px;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  margin-bottom: 12px;
`;

const Subtitle = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 16px;
  margin-bottom: 28px;
  line-height: 24px;
`;

const LinkText = styled.Text`
  color: ${({ theme }) => theme.primary};
  font-weight: 700;
`;

const FooterRow = styled.View`
  margin-top: 24px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const LoginScreen = () => {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const setError = useAuthStore((state) => state.setError);
  const showToast = useUIStore((state) => state.showToast);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "admin@emsapp.com", password: "password123" },
  });

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  const onSubmit = async (values: FormValues) => {
    try {
      await login(values);
      showToast("Welcome back!");
      router.replace("/");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      showToast(message, "error");
      setError(message);
    }
  };

  return (
    <Container
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
    >
      <Content>
        <Title>Welcome back</Title>
        <Subtitle>
          Sign in to manage employees, attendance, leave, and reports.
        </Subtitle>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Email"
              placeholder="hello@emsapp.com"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Password"
              placeholder="Enter your password"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message}
            />
          )}
        />
        <Button
          label={loading ? "Signing in…" : "Sign in"}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        />
        <FooterRow>
          <TouchableOpacity onPress={() => router.push("/forgot-password")}>
            <LinkText>Forgot password?</LinkText>
          </TouchableOpacity>
        </FooterRow>
        {loading && (
          <ActivityIndicator
            size="small"
            color="#4F46E5"
            style={{ marginTop: 24 }}
          />
        )}
      </Content>
    </Container>
  );
};

export default LoginScreen;
