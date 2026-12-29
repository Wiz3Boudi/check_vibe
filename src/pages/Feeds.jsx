import styled from "styled-components";
import { useFeeds } from "../hooks/useFeeds";
import { useDeleteAccount } from "../hooks/useDeleteAccount";
import { useLogout } from "../hooks/useLogout";

export default function Feeds() {
  const { deleteUser } = useDeleteAccount();
  const { clear } = useLogout();
  const { feeds, refresh, isFetching, fetchError } = useFeeds();
  console.log(isFetching, fetchError, feeds);
  return (
    <Container>
      <button
        onClick={deleteUser}
        style={{
          width: "fit-content",
          backgroundColor: "red",
          padding: "10px",
          borderRadius: "20px",
          cursor: "pointer",
          color: "white",
        }}
      >
        Delete
      </button>
      <button
        onClick={clear}
        style={{
          width: "fit-content",
          backgroundColor: "red",
          padding: "10px",
          borderRadius: "20px",
          cursor: "pointer",
          color: "white",
        }}
      >
        Log out
      </button>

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
