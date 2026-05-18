import { Text, TouchableOpacityProps } from "react-native";
import styled from "styled-components/native";

const Wrapper = styled.TouchableOpacity<{
  variant: "primary" | "secondary" | "ghost";
}>`
  min-height: 52px;
  padding: 0 18px;
  border-radius: 14px;
  background-color: ${({ theme, variant }) =>
    variant === "secondary"
      ? theme.secondary
      : variant === "ghost"
        ? "transparent"
        : theme.primary};
  justify-content: center;
  align-items: center;
  border-width: ${({ variant, theme }) =>
    variant === "ghost" ? "1px" : "0px"};
  border-color: ${({ theme }) => theme.border};
`;

const Label = styled(Text)<{ variant: "primary" | "secondary" | "ghost" }>`
  color: ${({ theme, variant }) =>
    variant === "ghost" ? theme.text : "#FFFFFF"};
  font-size: 15px;
  font-weight: 600;
`;

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: "primary" | "secondary" | "ghost";
}

const Button = ({ label, variant = "primary", ...props }: ButtonProps) => {
  return (
    <Wrapper variant={variant} activeOpacity={0.8} {...props}>
      <Label variant={variant}>{label}</Label>
    </Wrapper>
  );
};

export default Button;
