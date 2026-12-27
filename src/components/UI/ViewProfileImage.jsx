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
`;
const Overlay = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
`;
const Image = styled.img`
  max-width: 200px;
  max-height: 200px;
  border-radius: 50%;
  object-fit: cover;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  left: 15px;
  background: none;
  display: flex;
  justify-content: center;
  align-items: center;
  width: fit-content;
  &:hover {
    opacity: 0.5;
  }
`;
