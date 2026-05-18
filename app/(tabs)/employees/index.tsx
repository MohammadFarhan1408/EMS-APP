import EmployeeListItem from "@/components/EmployeeListItem";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import Input from "@/components/ui/Input";
import SectionHeader from "@/components/ui/SectionHeader";
import { useEmployeeStore } from "@/store/employeeStore";
import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { FlatList } from "react-native";
import styled from "styled-components/native";

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
  padding: 24px;
`;

const FilterRow = styled.View`
  flex-direction: row;
  margin-bottom: 18px;
`;

const Select = styled.Pressable`
  flex: 1;
  height: 52px;
  background-color: ${({ theme }) => theme.surface};
  border-radius: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.border};
  justify-content: center;
  padding: 0 16px;
  margin-right: 12px;
`;

const SelectLabel = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
`;

const EmployeeScreen = () => {
  const router = useRouter();
  const employees = useEmployeeStore((state) => state.employees);
  const loading = useEmployeeStore((state) => state.loading);
  const refreshEmployees = useEmployeeStore((state) => state.refreshEmployees);
  const searchTerm = useEmployeeStore((state) => state.searchTerm);
  const filterDepartment = useEmployeeStore((state) => state.filterDepartment);
  const setSearchTerm = useEmployeeStore((state) => state.setSearchTerm);
  const setFilterDepartment = useEmployeeStore(
    (state) => state.setFilterDepartment,
  );

  useEffect(() => {
    refreshEmployees();
  }, [refreshEmployees]);

  const departments = useMemo(
    () => [
      "All",
      ...Array.from(new Set(employees.map((item) => item.department))),
    ],
    [employees],
  );

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment =
        filterDepartment === "All" || employee.department === filterDepartment;
      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchTerm, filterDepartment]);

  const renderEmployee = ({ item }: { item: (typeof employees)[0] }) => (
    <EmployeeListItem
      employee={item}
      onPress={() => router.push(`/employees/${item.id}`)}
    />
  );

  return (
    <Container>
      <SectionHeader
        title="Employees"
        subtitle="Manage profiles, roles, and salary details"
      />
      <Card>
        <Input
          label="Search employees"
          placeholder="Search by name, email, or role"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <FilterRow>
          <Select
            onPress={() => {
              const currentIndex = departments.indexOf(filterDepartment);
              const nextIndex = (currentIndex + 1) % departments.length;
              setFilterDepartment(departments[nextIndex]);
            }}
          >
            <SelectLabel>{filterDepartment}</SelectLabel>
          </Select>
          <Button
            label="Add"
            variant="secondary"
            onPress={() => router.push("/employees/create")}
          />
        </FilterRow>
      </Card>
      {loading ? (
        <Card>
          <SectionHeader
            title="Loading employees"
            subtitle="Please wait while we fetch the latest roster."
          />
        </Card>
      ) : filteredEmployees.length === 0 ? (
        <EmptyState
          title="No employees found"
          subtitle="Try changing your search term or add a new profile."
        />
      ) : (
        <FlatList
          data={filteredEmployees}
          keyExtractor={(item) => item.id}
          renderItem={renderEmployee}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 14, paddingBottom: 30 }}
        />
      )}
    </Container>
  );
};

export default EmployeeScreen;
