import Avatar from "@/components/ui/Avatar";
import { Employee } from "@/types";
import { formatCurrency } from "@/utils/format";
import { TouchableOpacity } from "react-native";
import styled from "styled-components/native";

const Row = styled(TouchableOpacity)`
  width: 100%;
  padding: 18px;
  background-color: ${({ theme }) => theme.surface};
  border-radius: 20px;
  margin-bottom: 12px;
  flex-direction: row;
  align-items: center;
  shadow-color: #000;
  shadow-opacity: 0.05;
  shadow-radius: 14px;
  elevation: 4;
`;

const Detail = styled.View`
  flex: 1;
  margin-left: 16px;
`;

const Name = styled.Text`
  color: ${({ theme }) => theme.text};
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const Meta = styled.Text`
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  margin-bottom: 2px;
`;

const Tag = styled.View`
  margin-top: 10px;
  background-color: ${({ theme }) => theme.primary};
  align-self: flex-start;
  padding: 6px 10px;
  border-radius: 999px;
`;

const TagText = styled.Text`
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
`;

interface Props {
  employee: Employee;
  onPress: () => void;
}

const EmployeeListItem = ({ employee, onPress }: Props) => {
  return (
    <Row activeOpacity={0.8} onPress={onPress}>
      <Avatar uri={employee.avatar} size={52} />
      <Detail>
        <Name>{employee.name}</Name>
        <Meta>
          {employee.position} · {employee.department}
        </Meta>
        <Meta>{employee.email}</Meta>
        <Tag>
          <TagText>{formatCurrency(employee.salary)}</TagText>
        </Tag>
      </Detail>
    </Row>
  );
};

export default EmployeeListItem;
