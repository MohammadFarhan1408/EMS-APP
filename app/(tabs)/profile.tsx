import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const Container = styled.ScrollView`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  padding: 24px;
`;

const ProfileHeader = styled(Card)`
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

const Name = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 4px;
`;

const Subtitle = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
`;

const schema = z.object({
  phone: z.string().min(10, "Enter a valid phone number"),
  address: z.string().min(5, "Enter an address"),
  emergencyContact: z.string().min(10, "Enter an emergency contact"),
});

type FormValues = z.infer<typeof schema>;

const ProfileScreen = () => {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const logout = useAuthStore((state) => state.logout);
  const showToast = useUIStore((state) => state.showToast);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      phone: user?.phone ?? "",
      address: user?.address ?? "",
      emergencyContact: user?.emergencyContact ?? "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        phone: user.phone,
        address: user.address,
        emergencyContact: user.emergencyContact,
      });
    }
  }, [user, reset]);

  const onSubmit = async (values: FormValues) => {
    if (!user) return;
    try {
      await updateProfile(values);
      showToast("Profile updated successfully.");
    } catch {
      showToast("Unable to update profile.", "error");
    }
  };

  return (
    <Container contentContainerStyle={{ paddingBottom: 40 }}>
      <Content>
        <SectionHeader
          title="My profile"
          subtitle="Manage your account and contact details."
        />
        <ProfileHeader>
          <Avatar uri={user?.avatar ?? ""} size={80} />
          <View>
            <Name>{user?.name ?? "Team member"}</Name>
            <Subtitle>{user?.position ?? "Employee"}</Subtitle>
            <Subtitle>{user?.department ?? ""}</Subtitle>
          </View>
        </ProfileHeader>

        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Phone"
              keyboardType="phone-pad"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.phone?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="address"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Address"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.address?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="emergencyContact"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Emergency contact"
              keyboardType="phone-pad"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.emergencyContact?.message}
            />
          )}
        />
        <Button label="Save changes" onPress={handleSubmit(onSubmit)} />
        <Button
          label="Logout"
          variant="ghost"
          onPress={logout}
          style={{ marginTop: 12 }}
        />
      </Content>
    </Container>
  );
};

export default ProfileScreen;
