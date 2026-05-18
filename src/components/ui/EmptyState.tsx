import { Text, View } from "react-native";
import styled from "styled-components/native";

const Container = styled(View)`
  width: 100%;
  padding: 32px;
  border-radius: 24px;
  background-color: ${({ theme }) => theme.surface};
  align-items: center;
  justify-content: center;
  margin-top: 16px;
`;

const Title = styled(Text)`
  color: ${({ theme }) => theme.text};
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const Subtitle = styled(Text)`
  color: ${({ theme }) => theme.muted};
  text-align: center;
  line-height: 22px;
`;

const EmptyState = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <Container>
      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
    </Container>
  );
};

export default EmptyState;
