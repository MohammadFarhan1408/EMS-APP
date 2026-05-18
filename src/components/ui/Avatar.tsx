import { Image } from "react-native";
import styled from "styled-components/native";

const Container = styled.View`
  width: ${({ size }: { size: number }) => size}px;
  height: ${({ size }: { size: number }) => size}px;
  border-radius: ${({ size }: { size: number }) => size / 2}px;
  overflow: hidden;
  border-width: 2px;
  border-color: ${({ theme }) => theme.border};
  background-color: ${({ theme }) => theme.muted};
`;

const StyledImage = styled(Image)`
  width: 100%;
  height: 100%;
`;

interface AvatarProps {
  uri: string;
  size?: number;
}

const Avatar = ({ uri, size = 56 }: AvatarProps) => {
  return (
    <Container size={size}>
      <StyledImage source={{ uri }} resizeMode="cover" />
    </Container>
  );
};

export default Avatar;
