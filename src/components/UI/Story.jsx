import styled from "styled-components";
import imgss from "/images/check-vibe-1.jpg";

export default function Story({ story }) {
  console.log("hello");
  return (
    <StoryWrapper>
      osadjfioshaduifh
      <Imgae src={imgss} loading="lazy" alt="falid to load." />
    </StoryWrapper>
  );
}

const StoryWrapper = styled.div`
  width: 100px;
  hieght: 100px;
  padding: 9px;
  background-color: red;
  border-radius: 50%;
  display: none;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;
const Imgae = styled.img`
  object-fit: cover;
  width: 90%;
  height: 90%;
  border-radius: 50%;
  display: none;
`;
