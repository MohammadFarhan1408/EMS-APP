import { ReactNode } from "react";
import styled from "styled-components/native";

const Container = styled.View`
  width: 100%;
  padding: 20px;
  background-color: ${({ theme }) => theme.surface};
  border-radius: 24px;
  shadow-color: #000;
  shadow-opacity: 0.06;
  shadow-radius: 24px;
  elevation: 6;
  margin-bottom: 16px;
`;

const Card = ({ children }: { children: ReactNode }) => {
  return <Container>{children}</Container>;
};

export default Card;
