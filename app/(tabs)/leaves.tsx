import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import Input from "@/components/ui/Input";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAuthStore } from "@/store/authStore";
import { useLeaveStore } from "@/store/leaveStore";
import { useUIStore } from "@/store/uiStore";
import { getLeaveLabel } from "@/utils/format";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FlatList, View } from "react-native";
import styled from "styled-components/native";
import { z } from "zod";

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
  padding: 24px;
`;

const RequestRow = styled(Card)`
  margin-bottom: 12px;
`;

const RowTop = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const Title = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 16px;
  font-weight: 700;
`;

const Meta = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
`;

const StatusPill = styled.View<{ status: string }>`
  padding: 6px 10px;
  border-radius: 999px;
  background-color: ${({ status }) => status};
`;

const StatusText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
`;

const ApplyButton = styled(Button)`
  margin-top: 16px;
`;

const schema = z.object({
  type: z.string().min(3, "Enter a leave type"),
  startDate: z.string().min(10, "Select a valid date"),
  endDate: z.string().min(10, "Select a valid date"),
  reason: z.string().min(10, "Enter a reason"),
});

type FormValues = z.infer<typeof schema>;

const leaveStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "#22C55E";
    case "pending":
      return "#F59E0B";
    case "rejected":
      return "#EF4444";
    default:
      return "#64748B";
  }
};

const LeavesScreen = () => {
  const leaveRequests = useLeaveStore((state) => state.requests);
  const refreshLeaves = useLeaveStore((state) => state.refreshLeaves);
  const submitLeave = useLeaveStore((state) => state.submitLeave);
  const updateLeaveStatus = useLeaveStore((state) => state.updateLeaveStatus);
  const user = useAuthStore((state) => state.user);
  const showToast = useUIStore((state) => state.showToast);
  const [showForm, setShowForm] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "Paid Leave",
      startDate: "",
      endDate: "",
      reason: "",
    },
  });

  useEffect(() => {
    refreshLeaves();
  }, [refreshLeaves]);

  const myRequests = useMemo(
    () => leaveRequests.filter((request) => request.employeeId === user?.id),
    [leaveRequests, user?.id],
  );

  const isApprover = user?.role === "admin" || user?.role === "hr";

  const onSubmit = async (values: FormValues) => {
    try {
      await submitLeave({
        type: values.type,
        startDate: values.startDate,
        endDate: values.endDate,
        reason: values.reason,
        employeeId: user?.id ?? "unknown",
      });
      showToast("Leave request submitted.");
      reset();
      setShowForm(false);
    } catch {
      showToast("Unable to submit leave.", "error");
    }
  };

  const renderItem = ({ item }: { item: (typeof leaveRequests)[0] }) => (
    <RequestRow>
      <RowTop>
        <View>
          <Title>{item.type}</Title>
          <Meta>
            {item.startDate} - {item.endDate}
          </Meta>
        </View>
        <StatusPill status={leaveStatusColor(item.status)}>
          <StatusText>{getLeaveLabel(item.status)}</StatusText>
        </StatusPill>
      </RowTop>
      <Meta>{item.reason}</Meta>
      <Meta style={{ marginTop: 10 }}>Applied on {item.appliedAt}</Meta>
      {isApprover && item.status === "pending" ? (
        <View
          style={{
            flexDirection: "row",
            marginTop: 12,
            justifyContent: "space-between",
          }}
        >
          <Button
            label="Approve"
            onPress={() =>
              updateLeaveStatus(item.id, "approved")
                .then(() => showToast("Leave approved."))
                .catch(() => showToast("Unable to update.", "error"))
            }
          />
          <Button
            label="Reject"
            variant="ghost"
            onPress={() =>
              updateLeaveStatus(item.id, "rejected")
                .then(() => showToast("Leave rejected."))
                .catch(() => showToast("Unable to update.", "error"))
            }
          />
        </View>
      ) : null}
    </RequestRow>
  );

  return (
    <Container>
      <SectionHeader
        title="Leave management"
        subtitle="Request, review, and approve leave."
      />
      <Button
        label={showForm ? "Hide form" : "Apply for leave"}
        variant="secondary"
        onPress={() => setShowForm((prev) => !prev)}
      />
      {showForm ? (
        <Card>
          <Controller
            control={control}
            name="type"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Leave type"
                placeholder="Paid Leave"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.type?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="startDate"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Start date"
                placeholder="2024-07-10"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.startDate?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="endDate"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="End date"
                placeholder="2024-07-12"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.endDate?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="reason"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Reason"
                placeholder="Team offsite"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.reason?.message}
              />
            )}
          />
          <Button label="Submit request" onPress={handleSubmit(onSubmit)} />
        </Card>
      ) : null}
      {leaveRequests.length === 0 ? (
        <EmptyState
          title="No leave requests"
          subtitle="Create a leave request to get started."
        />
      ) : (
        <FlatList
          data={leaveRequests}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 30 }}
        />
      )}
    </Container>
  );
};

export default LeavesScreen;
