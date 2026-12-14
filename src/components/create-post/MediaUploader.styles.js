import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Title = styled.p`
  align-self: center;
  text-transform: uppercase;
  color: var(--text-muted);
  font-size: 0.8rem;
  padding: 5px;
`;

export const Status = styled.div`
  align-self: center;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 10px;
  font-size: 0.8rem;
  text-align: center;
  color: ${({ $isError }) => ($isError ? "red" : "var(--primary)")};
  background-color: #f1eef7;
`;

export const DropZone = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 16px 10px;
  border: 2px dashed
    ${({ $isActive }) => ($isActive ? "var(--primary)" : "var(--text-muted)")};
  border-radius: 20px;
  background-color: #f8fafc;
  cursor: pointer;

  &:hover {
    border-color: var(--primary);
  }
`;

export const IconBadge = styled.span`
  display: flex;
  padding: 8px;
  border: 1px solid #e2dfe7;
  border-radius: 10px;
  background-color: white;
  color: var(--primary);
`;

export const Heading = styled.span`
  font-size: 1.2rem;
  color: #000000;
`;

export const Hint = styled.span`
  font-size: 0.9rem;
  color: var(--text-secondary-color);
`;

export const BrowseLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 10px;
  background-color: var(--primary);
  color: white;
`;

export const PreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const PreviewItem = styled.div`
  position: relative;
  grid-column: ${({ $isSingle }) => ($isSingle ? "1 / -1" : "auto")};
  height: ${({ $isSingle }) => ($isSingle ? "400px" : "180px")};

  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
    background-color: black;
  }
`;

export const RemoveButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  padding: 6px;
  border-radius: 50%;
  background-color: white;
  cursor: pointer;

  &:hover {
    color: red;
  }
`;
