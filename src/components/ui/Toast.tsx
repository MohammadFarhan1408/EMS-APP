import { useUIStore } from "@/store/uiStore";
import { Text, View } from "react-native";
import styled from "styled-components/native";

const Container = styled(View)`
  position: absolute;
  left: 16px;
  right: 16px;
  top: 48px;
  padding: 16px 18px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.surface};
  shadow-color: #000;
  shadow-opacity: 0.12;
  shadow-radius: 18px;
  elevation: 10;
`;

const Message = styled(Text)<{ type: "success" | "error" | "info" }>`
  color: ${({ theme, type }) =>
    type === "success"
      ? theme.success
      : type === "error"
        ? theme.danger
        : theme.text};
  font-weight: 600;
`;

const Toast = () => {
  const toast = useUIStore((state) => state.toast);

  if (!toast) {
    return null;
  }

  return (
    <Container>
      <Message type={toast.type}>{toast.message}</Message>
    </Container>
  );
};

export default Toast;
