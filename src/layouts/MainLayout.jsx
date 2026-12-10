import { Outlet } from "react-router-dom";
import NavBar from "../components/UI/NavBar";
import styled from "styled-components";
import Header from "../components/UI/Header";

export default function MainLayout() {
  return (
    <Container>
      <Header />
      <Outlet>
        <h2>This thi form the outlet </h2>
      </Outlet>
      <Footer>
        <NavBar />
      </Footer>
    </Container>
  );
}

const Container = styled.div``;
const Footer = styled.div``;
