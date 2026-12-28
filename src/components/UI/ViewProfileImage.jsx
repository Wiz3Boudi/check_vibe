import { X } from "lucide-react";
import styled from "styled-components";

export function ViewProfileImage({ url, handleClose }) {
  return (
    <Container>
      <Overlay>
        <CloseButton onClick={handleClose}>
          <X />
        </CloseButton>
        <Image loading="lazy" src={url} alt={url} />
      </Overlay>
    </Container>
  );
}

const Container = styled.div`
  position: fixed;
  inset: 0;
  backdrop-filter: blur(4px);
  z-index: 1005;
`;
const Overlay = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Image = styled.img`
  max-width: 300px;
  max-height: 300px;
  height: 100%;
  width: 100%;
  border-radius: 50%;
  object-fit: cover;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  border-radius: 50%;
  padding: 5px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  width: fit-content;
  &:hover {
    opacity: 0.5;
  }
`;
