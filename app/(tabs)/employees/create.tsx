import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import SectionHeader from "@/components/ui/SectionHeader";
import { useEmployeeStore } from "@/store/employeeStore";
import { useUIStore } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { ScrollView } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(3, "Enter a full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a phone number"),
  department: z.string().min(2, "Enter a department"),
  position: z.string().min(2, "Enter a position"),
  salary: z.number().min(1000, "Enter a valid salary"),
  joiningDate: z.string().min(10, "Enter a valid date"),
  address: z.string().min(5, "Enter an address"),
  emergencyContact: z.string().min(10, "Enter an emergency contact"),
});

type FormValues = z.infer<typeof schema>;

const Container = styled(ScrollView)`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  padding: 24px;
`;

const fieldDefaults = {
  name: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  salary: 0,
  joiningDate: "",
  address: "",
  emergencyContact: "",
};

const CreateEmployeeScreen = () => {
  const router = useRouter();
  const addEmployee = useEmployeeStore((state) => state.addEmployee);
  const showToast = useUIStore((state) => state.showToast);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: fieldDefaults,
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await addEmployee({
        ...values,
        role: "employee",
        status: "active",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80",
      });
      showToast("Employee added successfully.");
      router.push("/employees");
    } catch {
      showToast("Unable to save employee.", "error");
    }
  };

  return (
    <Container contentContainerStyle={{ paddingBottom: 40 }}>
      <Content>
        <SectionHeader
          title="Add employee"
          subtitle="Create a new team profile."
        />
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Name"
              placeholder="Jane Cooper"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.name?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Email"
              placeholder="jane.cooper@emsapp.com"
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
          name="phone"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Phone"
              placeholder="+1 415 555 0198"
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
              placeholder="Engineering"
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
              placeholder="Senior Developer"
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
              placeholder="120000"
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
          name="joiningDate"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Joining date"
              placeholder="2024-07-01"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.joiningDate?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="address"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Address"
              placeholder="450 Mission St, San Francisco"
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
              placeholder="+1 415 555 0160"
              keyboardType="phone-pad"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.emergencyContact?.message}
            />
          )}
        />
        <Button label="Save employee" onPress={handleSubmit(onSubmit)} />
      </Content>
    </Container>
  );
};

export default CreateEmployeeScreen;
