import { Link } from "react-router-dom";
import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1004;
  display: flex;
  justify-content: center;
  padding: 2rem 0;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
`;

export const Dialog = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 100%;
  padding: 10px 0;
  border-radius: 20px;
  background-color: white;

  @media (min-width: 768px) {
    width: 40%;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 13px 20px;
`;

export const Title = styled.h3`
  span {
    color: var(--primary);
  }
`;

export const CloseButton = styled.button`
  display: flex;
  padding: 3px;
  border-radius: 50%;
  opacity: 0.5;
  cursor: pointer;

  &:hover {
    opacity: 1;
  }
`;

export const Tabs = styled.div`
  display: flex;
`;

export const Tab = styled.button`
  width: 50%;
  height: 60px;
  flex-shrink: 0;
  border-top: 1px solid #c4c7c9;
  border-bottom: 2px solid
    ${({ $isActive }) => ($isActive ? "var(--primary)" : "#c4c7c9")};
  background: ${({ $isActive }) => ($isActive ? "#f3f9fc" : "none")};
  color: ${({ $isActive }) => ($isActive ? "var(--primary)" : "#494454")};
  font-size: 1.02rem;
  font-weight: 600;
  cursor: pointer;
`;

export const Form = styled.form`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 1rem;
  min-height: 0;
  padding: 10px;
  overflow-y: auto;
  scrollbar-width: none;
  position: relative;

  & > * {
    flex-shrink: 0;
  }
`;

export const Label = styled.label`
  text-transform: uppercase;
  color: var(--text-muted);
`;

const fieldStyles = `
  outline: none;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  color: var(--text-secondary-color);
  font-size: 16px;

  &:focus {
    border: 2px solid var(--primary);
  }
`;

export const LocationInput = styled.input`
  ${fieldStyles}
  min-height: 35px;
  padding: 0 10px;
`;

export const CaptionInput = styled.textarea`
  ${fieldStyles}
  min-height: 60px;
  padding: 10px;
  font-family: sans-serif;
`;

export const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px;
`;

export const TagListTitle = styled.p`
  width: 100%;
  text-transform: uppercase;
  color: var(--text-muted);
`;

export const Tag = styled.button`
  padding: 5px 10px;
  border-radius: 20px;
  color: var(--primary);
  font-size: 14px;
  cursor: pointer;

  &[aria-pressed="true"] {
    background-color: var(--primary);
    color: white;
  }
`;

export const SubmitButton = styled.button`
  padding: 14px 0;
  border-radius: 20px;
  background-color: var(--primary);
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  &:disabled {
    cursor: not-allowed;
    background-color: #8b5ce9;
  }
`;

export const FormError = styled.p`
  text-align: center;
  color: red;
  font-size: 0.9rem;
`;
