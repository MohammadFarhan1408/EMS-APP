import styled from "styled-components/native";

const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
`;

const Content = styled.View`
  flex: 1;
  margin-right: 12px;
`;

const Title = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 20px;
  font-weight: 700;
`;

const Subtitle = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
`;

const SectionHeader = ({
  title,
  subtitle,
  endComponent,
}: {
  title: string;
  subtitle?: string;
  endComponent?: React.ReactNode;
}) => {
  return (
    <HeaderRow>
      <Content>
        <Title>{title}</Title>
        {subtitle ? <Subtitle>{subtitle}</Subtitle> : null}
      </Content>
      {endComponent}
    </HeaderRow>
  );
};

export default SectionHeader;
