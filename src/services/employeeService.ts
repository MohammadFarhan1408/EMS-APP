import { Employee } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EMPLOYEE_STORAGE_KEY = "ems_employees";

const initialEmployees: Employee[] = [
  {
    id: "e1",
    name: "Ethan Reed",
    email: "ethan.reed@emsapp.com",
    phone: "+1 415 555 0195",
    department: "Engineering",
    position: "Backend Engineer",
    salary: 112000,
    joiningDate: "2023-02-12",
    status: "active",
    address: "123 4th St, San Francisco, CA",
    emergencyContact: "+1 415 555 0121",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80",
    role: "employee",
  },
  {
    id: "e2",
    name: "Ava Patel",
    email: "ava.patel@emsapp.com",
    phone: "+1 646 555 0132",
    department: "Product",
    position: "Product Manager",
    salary: 98000,
    joiningDate: "2022-11-08",
    status: "active",
    address: "221B Baker Street, New York, NY",
    emergencyContact: "+1 646 555 0182",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80",
    role: "employee",
  },
  {
    id: "e3",
    name: "Lucas Morgan",
    email: "lucas.morgan@emsapp.com",
    phone: "+1 213 555 0178",
    department: "Design",
    position: "UX Designer",
    salary: 90000,
    joiningDate: "2023-05-20",
    status: "active",
    address: "930 Sunset Blvd, Los Angeles, CA",
    emergencyContact: "+1 213 555 0163",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80",
    role: "employee",
  },
  {
    id: "e4",
    name: "Grace Lin",
    email: "grace.lin@emsapp.com",
    phone: "+1 510 555 0154",
    department: "Finance",
    position: "Payroll Coordinator",
    salary: 78000,
    joiningDate: "2021-09-14",
    status: "active",
    address: "720 3rd Ave, Oakland, CA",
    emergencyContact: "+1 510 555 0114",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&q=80",
    role: "employee",
  },
];

const loadEmployees = async (): Promise<Employee[]> => {
  const stored = await AsyncStorage.getItem(EMPLOYEE_STORAGE_KEY);
  if (!stored) {
    await AsyncStorage.setItem(
      EMPLOYEE_STORAGE_KEY,
      JSON.stringify(initialEmployees),
    );
    return initialEmployees;
  }
  try {
    return JSON.parse(stored) as Employee[];
  } catch {
    await AsyncStorage.setItem(
      EMPLOYEE_STORAGE_KEY,
      JSON.stringify(initialEmployees),
    );
    return initialEmployees;
  }
};

const saveEmployees = async (employees: Employee[]) => {
  await AsyncStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(employees));
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const getEmployees = async (): Promise<Employee[]> => {
  return await loadEmployees();
};

const getEmployeeById = async (id: string): Promise<Employee | undefined> => {
  const employees = await loadEmployees();
  return employees.find((employee) => employee.id === id);
};

const createEmployee = async (
  employee: Omit<Employee, "id">,
): Promise<Employee> => {
  const newEmployee: Employee = { id: generateId(), ...employee };
  const employees = await loadEmployees();
  const updated = [newEmployee, ...employees];
  await saveEmployees(updated);
  return newEmployee;
};

const updateEmployee = async (
  id: string,
  updates: Partial<Employee>,
): Promise<Employee> => {
  const employees = await loadEmployees();
  const updatedEmployees = employees.map((employee) =>
    employee.id === id ? { ...employee, ...updates } : employee,
  );
  const updated = updatedEmployees as Employee[];
  await saveEmployees(updated);
  const existing = updated.find((employee) => employee.id === id);
  if (!existing) {
    throw new Error("Employee not found.");
  }
  return existing;
};

const deleteEmployee = async (id: string) => {
  const employees = await loadEmployees();
  const filtered = employees.filter((employee) => employee.id !== id);
  await saveEmployees(filtered);
};

const employeeService = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};

export default employeeService;
