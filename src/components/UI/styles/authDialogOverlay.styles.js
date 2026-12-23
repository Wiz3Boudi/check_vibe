import styled from "styled-components";
import { Link } from "react-router-dom";

export const AuthDialogOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.3);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
`;

export const AuthDialogCard = styled.div`
  position: relative;
  width: min(80%, 360px);
  padding: 48px 24px 24px;
  border-radius: 16px;
  background: white;
  color: #111;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

export const AuthDialogClose = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  padding: 6px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;

  &:hover {
    background: #f0f0f0;
  }
`;

export const AuthDialogMessage = styled.p`
  margin: 0 0 20px;
  font-size: 18px;
`;

export const AuthDialogLink = styled(Link)`
  display: inline-block;
  padding: 10px 28px;
  border-radius: 999px;
  background: #111;
  color: white;
  text-decoration: none;

  &:hover {
    opacity: 0.85;
  }
`;
