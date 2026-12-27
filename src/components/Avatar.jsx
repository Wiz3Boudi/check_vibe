import styled from "styled-components";
import { Plus } from "lucide-react";

export default function Avatar({ src, alt, handleClose }) {
  return (
    <AvatarCustom>
      <div>
        <div>
          <Image onClick={() => handleClose()} src={src} alt={alt} />
        </div>
        <button>
          <Plus />
        </button>
      </div>
    </AvatarCustom>
  );
}
const AvatarCustom = styled.div`
  div {
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    border-radius: 50%;
  }
  & > div {
    position: relative;
  }
  & > div div {
    background-color: var(--primary);
    padding: 2px;
  }
  button {
    position: absolute;
    right: 0;
    bottom: 0;
    display:flex
    justify-content: center;
    align-items: center;
    background: none;
    svg {
      background-color: var(--primary);
      color: white;
      border: 2px solid white;
      border-radius: 50%;
      cursor: pointer;
    }
  }
`;
const Image = styled.img`
  width: 100px;
  aspect-ratio: 1/1;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
`;
