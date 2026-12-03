import { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchAPI } from "../APIs/fetchApi";
import { useNavigate } from "react-router-dom";

export default function Feeds() {
  const navigate = useNavigate();

  const [isLoading, setLoading] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    localStorage.clear("token");
    const f = async () => {
      try {
        setLoading(true);
        const response = await fetchAPI({
          url: "feeds",
          credential: true,
        });

        console.log(response);
        console.log("hello");
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    f();
  }, []);

  function destroyToken() {
    localStorage.removeItem("token");
    navigate("/login");
  }
  return (
    <Container>
      {isLoading ? (
        <h1>Loading...</h1>
      ) : (
        <Button onClick={destroyToken}>Log out</Button>
      )}
    </Container>
  );
}

const Container = styled.div``;
const Button = styled.button``;
