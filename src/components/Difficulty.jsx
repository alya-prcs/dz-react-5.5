import styled from "styled-components";

const Wrapper = styled.div`
  margin-top: 10px;
`;

const Title = styled.p`
  font-size: 12px;
  margin-bottom: 5px;
`;

const Buttons = styled.div`
  display: flex;
  gap: 5px;
`;

const Btn = styled.span`
  padding: 5px 10px;
  border-radius: 10px;
  font-size: 12px;
  background-color: ${({ active }) =>
    active ? "#ff6b6b" : "#eee"};
  color: ${({ active }) =>
    active ? "white" : "#666"};
`;

export default function Difficulty({ level }) {
  return (
    <Wrapper>
      <Title>Difficulty</Title>
      <Buttons>
        <Btn active={level === 0}>Easy</Btn>
        <Btn active={level === 1}>Medium</Btn>
        <Btn active={level === 2}>Hard</Btn>
      </Buttons>
    </Wrapper>
  );
}