import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import authService from "@/services/authService";
import { useUIStore } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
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

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const showToast = useUIStore((state) => state.showToast);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const message = await authService.forgotPassword(values.email);
      showToast(message, "info");
      router.push("/login");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send reset email.";
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
    >
      <Content>
        <Title>Forgot password</Title>
        <Subtitle>
          Enter your email address and we’ll send you a reset link.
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
        <Button
          label={loading ? "Sending…" : "Send reset link"}
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
        />
        <FooterRow>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <LinkText>Back to sign in</LinkText>
          </TouchableOpacity>
          {loading && <ActivityIndicator size="small" color="#4F46E5" />}
        </FooterRow>
      </Content>
    </Container>
  );
};

export default ForgotPasswordScreen;
