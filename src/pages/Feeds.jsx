import { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchAPI } from "../APIs/fetchApi";
import { useLogout } from "../hooks/useLogout";
import { useAuth } from "../contexts/Auth";
import { useDeleteAccount } from "../hooks/useDeleteAccount";

export default function Feeds() {
  const { error, isClearing, message, clear } = useLogout();
  const {
    deleteUser,
    deleteUserMessageError,
    isDeletingUser,
    deleteUserSuccessMessage,
  } = useDeleteAccount();
  console.log(deleteUserMessageError, deleteUserSuccessMessage, isDeletingUser);

  const { user, onUserAuthenticate } = useAuth();
  console.log(user);

  const [isLoading, setLoading] = useState(false);
  useEffect(() => {
    const f = async () => {
      try {
        setLoading(true);
        const user = await fetchAPI({
          url: "feeds",
          credential: true,
        });
        onUserAuthenticate?.(user.payload);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    f();
  }, []);
  return (
    <Container>
      {isLoading ? (
        <h1>Loading...</h1>
      ) : (
        <>
          <Button
            onClick={clear}
            style={{
              color: !user && "initial",
              backgroundColor: !user && "#e2dbdb",
            }}
          >
            {user ? "Log out" : "Login"}
          </Button>
          {user && <Button onClick={deleteUser}>Delete Account</Button>}
        </>
      )}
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
