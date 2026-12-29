import styled from "styled-components";
import { useFeeds } from "../hooks/useFeeds";

export default function Feeds() {
  const { feeds, refresh, isFetching, fetchError } = useFeeds();
  console.log(isFetching, fetchError, feeds);
  // console.log(feeds, fetchError, isFetching);
  return (
    <Container>
      <h1>Hello</h1>
      <Button onClick={() => refresh()}> Load </Button>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
const Button = styled.button`
  color: #ed050577;
  background-color: #e4b6b677;
  padding: 5px;
  font-size: 1.1rem;
  border-radius: 10px;
  cursor: pointer;
`;
