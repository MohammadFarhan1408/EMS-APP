import { AuthCredentials, AuthResponse } from "@/types";

const mockUsers: Array<AuthResponse> = [
  {
    token: "admin-token-ems",
    user: {
      id: "u1",
      name: "Olivia James",
      email: "admin@emsapp.com",
      phone: "+1 415 555 0147",
      role: "admin",
      department: "Executive",
      position: "Chief People Officer",
      status: "active",
      joiningDate: "2022-01-15",
      address: "291 Market Street, San Francisco, CA",
      emergencyContact: "+1 415 555 0199",
      avatar:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80",
    },
  },
  {
    token: "hr-token-ems",
    user: {
      id: "u2",
      name: "Sophia Brooks",
      email: "hr@emsapp.com",
      phone: "+1 212 555 0123",
      role: "hr",
      department: "Human Resources",
      position: "HR Manager",
      status: "active",
      joiningDate: "2022-10-01",
      address: "40 Wall Street, New York, NY",
      emergencyContact: "+1 212 555 0188",
      avatar:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80",
    },
  },
  {
    token: "employee-token-ems",
    user: {
      id: "u3",
      name: "Mia Carter",
      email: "employee@emsapp.com",
      phone: "+1 312 555 0141",
      role: "employee",
      department: "Product",
      position: "Product Designer",
      status: "active",
      joiningDate: "2023-04-15",
      address: "850 W Fulton Market, Chicago, IL",
      emergencyContact: "+1 312 555 0171",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
    },
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const login = async (credentials: AuthCredentials): Promise<AuthResponse> => {
  await delay(700);

  const user = mockUsers.find(
    (candidate) =>
      candidate.user.email === credentials.email &&
      credentials.password === "password123",
  );

  if (!user) {
    throw new Error("Invalid email or password. Use password123 for the demo.");
  }

  return user;
};

const forgotPassword = async (email: string): Promise<string> => {
  await delay(500);

  const match = mockUsers.find((user) => user.user.email === email);

  if (!match) {
    throw new Error("We could not find an account with that email address.");
  }

  return "If this were a real system, a password reset link would be sent to your email.";
};

const authService = {
  login,
  forgotPassword,
};

export default authService;
