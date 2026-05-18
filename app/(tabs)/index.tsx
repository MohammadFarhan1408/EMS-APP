import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useAuthStore } from "@/store/authStore";
import { useEmployeeStore } from "@/store/employeeStore";
import { useLeaveStore } from "@/store/leaveStore";
import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { ScrollView } from "react-native";
import styled from "styled-components/native";

const Container = styled(ScrollView)`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
`;

const Content = styled.View`
  padding: 24px;
`;

const StatsRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const StatCard = styled(Card)`
  flex: 1;
  min-width: 48%;
  margin-right: 8px;
  margin-bottom: 12px;
`;

const StatValue = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 28px;
  font-weight: 800;
  margin-top: 10px;
`;

const StatLabel = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
`;

const Banner = styled(Card)`
  background-color: ${({ theme }) => theme.primary};
`;

const BannerText = styled.Text`
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const BannerMeta = styled.Text`
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  line-height: 20px;
`;

const RecentCard = styled(Card)`
  padding: 20px;
`;

const RecentItem = styled.View`
  margin-bottom: 18px;
`;

const RecentTitle = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 16px;
  font-weight: 700;
`;

const RecentDetail = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
  margin-top: 4px;
`;

const Dashboard = () => {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const employees = useEmployeeStore((state) => state.employees);
  const refreshEmployees = useEmployeeStore((state) => state.refreshEmployees);
  const attendance = useAttendanceStore((state) => state.records);
  const refreshAttendance = useAttendanceStore(
    (state) => state.refreshAttendance,
  );
  const leaves = useLeaveStore((state) => state.requests);
  const refreshLeaves = useLeaveStore((state) => state.refreshLeaves);

  useEffect(() => {
    refreshEmployees();
    refreshAttendance();
    refreshLeaves();
  }, [refreshEmployees, refreshAttendance, refreshLeaves]);

  const pendingLeaves = useMemo(
    () => leaves.filter((item) => item.status === "pending").length,
    [leaves],
  );
  const presentCount = useMemo(
    () => attendance.filter((item) => item.status === "present").length,
    [attendance],
  );
  const lateCount = useMemo(
    () => attendance.filter((item) => item.status === "late").length,
    [attendance],
  );

  return (
    <Container>
      <Content>
        <SectionHeader
          title={`Hello, ${user?.name.split(" ")[0] ?? "Team"}`}
          subtitle="Your EMS workspace"
        />

        <Banner>
          <BannerText>Modern employee management</BannerText>
          <BannerMeta>
            Review employee activity, attendance, leave insights, and complete
            work actions from one dashboard.
          </BannerMeta>
        </Banner>

        <SectionHeader title="Quick stats" />
        <StatsRow>
          <StatCard>
            <StatLabel>Total employees</StatLabel>
            <StatValue>{employees.length}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Present today</StatLabel>
            <StatValue>{presentCount}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Late arrivals</StatLabel>
            <StatValue>{lateCount}</StatValue>
          </StatCard>
          <StatCard>
            <StatLabel>Leaves pending</StatLabel>
            <StatValue>{pendingLeaves}</StatValue>
          </StatCard>
        </StatsRow>

        <SectionHeader title="Quick actions" />
        <Button
          label="Add employee"
          onPress={() => router.push("/employees/create")}
        />
        <Button
          label="Review attendance"
          variant="secondary"
          onPress={() => router.push("/attendance")}
          style={{ marginTop: 12 }}
        />

        <SectionHeader
          title="Recent activity"
          subtitle="Latest updates from HR and operations"
        />
        <RecentCard>
          <RecentItem>
            <RecentTitle>Employee roster refreshed</RecentTitle>
            <RecentDetail>
              {employees.length} profiles are available across departments.
            </RecentDetail>
          </RecentItem>
          <RecentItem>
            <RecentTitle>Attendance summary updated</RecentTitle>
            <RecentDetail>
              {presentCount} present and {lateCount} late today.
            </RecentDetail>
          </RecentItem>
          <RecentItem>
            <RecentTitle>Leave approvals</RecentTitle>
            <RecentDetail>{pendingLeaves} request(s) need review.</RecentDetail>
          </RecentItem>
        </RecentCard>
      </Content>
    </Container>
  );
};

export default Dashboard;
