import { Slot } from "expo-router";
import styled from "styled-components/native";

const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${({ theme }) => theme.background};
  padding: 24px;
`;

const AuthLayout = () => {
  return (
    <Container>
      <Slot />
    </Container>
  );
};

export default AuthLayout;
