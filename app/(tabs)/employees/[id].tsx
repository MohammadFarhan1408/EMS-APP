import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import SectionHeader from "@/components/ui/SectionHeader";
import { useEmployeeStore } from "@/store/employeeStore";
import { useUIStore } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, ScrollView, View } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const ProfileHeader = styled(Card)`
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;

const Info = styled.View`
  flex: 1;
`;

const Name = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 4px;
`;

const Meta = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
  margin-bottom: 8px;
`;

const Label = styled.Text`
  color: ${({ theme }) => theme.muted};
  margin-top: 20px;
  font-size: 14px;
`;

const Detail = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 15px;
  margin-bottom: 10px;
`;

const Container = styled(ScrollView)`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  padding: 24px;
`;

const schema = z.object({
  name: z.string().min(3),
  phone: z.string().min(10),
  department: z.string().min(2),
  position: z.string().min(2),
  salary: z.number().min(1000),
  address: z.string().min(5),
  emergencyContact: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

const EmployeeDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const refreshEmployees = useEmployeeStore((state) => state.refreshEmployees);
  const employees = useEmployeeStore((state) => state.employees);
  const updateEmployee = useEmployeeStore((state) => state.updateEmployee);
  const [isEdit, setIsEdit] = useState(false);
  const showToast = useUIStore((state) => state.showToast);

  const employee = useMemo(
    () => employees.find((item) => item.id === id),
    [employees, id],
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: employee?.name ?? "",
      phone: employee?.phone ?? "",
      department: employee?.department ?? "",
      position: employee?.position ?? "",
      salary: employee?.salary ?? 0,
      address: employee?.address ?? "",
      emergencyContact: employee?.emergencyContact ?? "",
    },
  });

  useEffect(() => {
    if (!employee) {
      refreshEmployees();
    } else {
      reset({
        name: employee.name,
        phone: employee.phone,
        department: employee.department,
        position: employee.position,
        salary: employee.salary,
        address: employee.address,
        emergencyContact: employee.emergencyContact,
      });
    }
  }, [employee, refreshEmployees, reset]);

  if (!employee) {
    return (
      <Container
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 24,
        }}
      >
        <ActivityIndicator size="large" color="#4F46E5" />
      </Container>
    );
  }

  const onSubmit = async (values: FormValues) => {
    try {
      await updateEmployee(employee.id, values);
      showToast("Profile updated successfully.");
      setIsEdit(false);
    } catch {
      showToast("Unable to update profile.", "error");
    }
  };

  return (
    <Container>
      <Content>
        <SectionHeader title="Employee details" subtitle={employee.position} />
        <ProfileHeader>
          <Avatar uri={employee.avatar} size={80} />
          <Info>
            <Name>{employee.name}</Name>
            <Meta>{employee.department}</Meta>
            <Meta>{employee.email}</Meta>
          </Info>
        </ProfileHeader>

        <Label>Status</Label>
        <Detail>{employee.status}</Detail>
        <Label>Joining date</Label>
        <Detail>{employee.joiningDate}</Detail>

        <Button
          label={isEdit ? "Cancel edit" : "Edit profile"}
          variant="secondary"
          onPress={() => setIsEdit((prev) => !prev)}
        />

        {isEdit ? (
          <View>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.name?.message}
                />
              )}
            />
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
              name="department"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Department"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.department?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="position"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Position"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors.position?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="salary"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Salary"
                  keyboardType="numeric"
                  onBlur={onBlur}
                  onChangeText={(text) => onChange(Number(text))}
                  value={value ? String(value) : ""}
                  error={errors.salary?.message}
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
          </View>
        ) : (
          <View>
            <Label>Email</Label>
            <Detail>{employee.email}</Detail>
            <Label>Phone</Label>
            <Detail>{employee.phone}</Detail>
            <Label>Salary</Label>
            <Detail>${employee.salary.toLocaleString()}</Detail>
            <Label>Emergency contact</Label>
            <Detail>{employee.emergencyContact}</Detail>
            <Button
              label="Back to employees"
              variant="ghost"
              onPress={() => router.back()}
            />
          </View>
        )}
      </Content>
    </Container>
  );
};

export default EmployeeDetailScreen;
