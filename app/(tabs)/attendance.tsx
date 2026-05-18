import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import {
  formatDate,
  getAttendanceColor,
  getAttendanceLabel,
} from "@/utils/format";
import { useEffect, useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import styled from "styled-components/native";

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
  padding: 24px;
`;

const RecordCard = styled(Card)`
  margin-bottom: 12px;
`;

const RecordRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const RecordText = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
`;

const Label = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 12px;
`;

const StatusBadge = styled.View<{ status: string }>`
  padding: 6px 12px;
  border-radius: 999px;
  background-color: ${({ status }) => status};
`;

const StatusLabel = styled.Text`
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
`;

const ButtonRow = styled.View`
  margin-top: 12px;
  flex-direction: row;
  justify-content: space-between;
`;

const attendanceOptions = ["present", "late", "absent"] as const;

const AttendanceScreen = () => {
  const attendance = useAttendanceStore((state) => state.records);
  const refreshAttendance = useAttendanceStore(
    (state) => state.refreshAttendance,
  );
  const addAttendance = useAttendanceStore((state) => state.addAttendance);
  const user = useAuthStore((state) => state.user);
  const showToast = useUIStore((state) => state.showToast);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    refreshAttendance();
  }, [refreshAttendance]);

  const currentDate = formatDate(new Date().toISOString().slice(0, 10));
  const userRecords = useMemo(
    () => attendance.filter((record) => record.employeeId === user?.id),
    [attendance, user?.id],
  );

  const handleMarkAttendance = async (
    status: "present" | "late" | "absent",
  ) => {
    if (!user) return;
    setMarking(true);
    try {
      await addAttendance({
        employeeId: user.id,
        date: new Date().toISOString().slice(0, 10),
        status,
        note:
          status === "late"
            ? "Arrived late today"
            : status === "absent"
              ? "Out of office"
              : "Checked in",
      });
      showToast(`Marked ${getAttendanceLabel(status)} successfully.`);
    } catch {
      showToast("Could not save attendance.", "error");
    } finally {
      setMarking(false);
    }
  };

  const renderItem = ({ item }: { item: (typeof attendance)[0] }) => (
    <RecordCard>
      <RecordRow>
        <View>
          <RecordText>{formatDate(item.date)}</RecordText>
          <Label>{item.note}</Label>
        </View>
        <StatusBadge status={getAttendanceColor(item.status)}>
          <StatusLabel>{getAttendanceLabel(item.status)}</StatusLabel>
        </StatusBadge>
      </RecordRow>
    </RecordCard>
  );

  return (
    <Container>
      <SectionHeader
        title="Attendance"
        subtitle="Track daily presence and history."
      />
      <Card>
        <Label>Today</Label>
        <RecordText>{currentDate}</RecordText>
        <ButtonRow>
          {attendanceOptions.map((option) => (
            <Button
              key={option}
              label={
                option === "present"
                  ? "Present"
                  : option === "late"
                    ? "Late"
                    : "Absent"
              }
              variant={option === "present" ? "primary" : "secondary"}
              onPress={() => handleMarkAttendance(option)}
              disabled={marking}
            />
          ))}
        </ButtonRow>
      </Card>
      <SectionHeader
        title="My attendance"
        subtitle="Latest attendance history."
      />
      {userRecords.length === 0 ? (
        <EmptyState
          title="No attendance records"
          subtitle="Mark your first attendance entry to see history."
        />
      ) : (
        <FlatList
          data={userRecords}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 30 }}
        />
      )}
    </Container>
  );
};

export default AttendanceScreen;
