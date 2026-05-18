import employeeService from "@/services/employeeService";
import { Employee } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface EmployeeState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  filterDepartment: string;
  refreshEmployees: () => Promise<void>;
  setSearchTerm: (value: string) => void;
  setFilterDepartment: (value: string) => void;
  addEmployee: (payload: Omit<Employee, "id">) => Promise<Employee>;
  updateEmployee: (id: string, payload: Partial<Employee>) => Promise<Employee>;
  removeEmployee: (id: string) => Promise<void>;
}

export const useEmployeeStore = create<EmployeeState>()(
  persist(
    (set) => ({
      employees: [],
      loading: false,
      error: null,
      searchTerm: "",
      filterDepartment: "All",
      refreshEmployees: async () => {
        set({ loading: true, error: null });

        try {
          const employees = await employeeService.getEmployees();

          console.log("EMPLOYEES RESPONSE:", employees);

          set({
            employees: Array.isArray(employees) ? employees : [],
            loading: false,
          });
        } catch (error) {
          console.log(error);

          set({
            error: "Unable to load employees.",
            loading: false,
            employees: [],
          });
        }
      },
      setSearchTerm: (value) => set({ searchTerm: value }),
      setFilterDepartment: (value) => set({ filterDepartment: value }),
      addEmployee: async (payload) => {
        set({ loading: true, error: null });
        try {
          const employee = await employeeService.createEmployee(payload);
          set((state) => ({
            employees: [employee, ...state.employees],
            loading: false,
          }));
          return employee;
        } catch (error) {
          set({ error: "Unable to add employee.", loading: false });
          throw error;
        }
      },
      updateEmployee: async (id, payload) => {
        set({ loading: true, error: null });
        try {
          const employee = await employeeService.updateEmployee(id, payload);
          set((state) => ({
            employees: state.employees.map((item) =>
              item.id === id ? employee : item,
            ),
            loading: false,
          }));
          return employee;
        } catch (error) {
          set({ error: "Unable to update employee.", loading: false });
          throw error;
        }
      },
      removeEmployee: async (id) => {
        set({ loading: true, error: null });
        try {
          await employeeService.deleteEmployee(id);
          set((state) => ({
            employees: state.employees.filter((employee) => employee.id !== id),
            loading: false,
          }));
        } catch (error) {
          set({ error: "Unable to delete employee.", loading: false });
          throw error;
        }
      },
    }),
    {
      name: "ems_employees",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        employees: state.employees,
        searchTerm: state.searchTerm,
        filterDepartment: state.filterDepartment,
      }),
    },
  ),
);
