import { TextInputProps } from "react-native";
import styled from "styled-components/native";

const Container = styled.View`
  width: 100%;
  margin-bottom: 16px;
`;

const Field = styled.TextInput`
  height: 52px;
  padding: 0 16px;
  background-color: ${({ theme }) => theme.surface};
  border-radius: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  font-size: 15px;
`;

const Label = styled.Text`
  margin-bottom: 8px;
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  font-weight: 600;
`;

const ErrorText = styled.Text`
  color: ${({ theme }) => theme.danger};
  margin-top: 6px;
  font-size: 13px;
`;

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

const Input = ({ label, error, ...props }: InputProps) => {
  return (
    <Container>
      {label ? <Label>{label}</Label> : null}
      <Field placeholderTextColor="#94A3B8" {...props} />
      {error ? <ErrorText>{error}</ErrorText> : null}
    </Container>
  );
};

export default Input;
