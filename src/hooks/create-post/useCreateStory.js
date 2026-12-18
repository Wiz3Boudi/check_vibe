import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";

const STORY_LIFETIME_MS = 24 * 60 * 60 * 1000;

export function useCreateStory() {
  const { dispatch } = useCreatePost;

  return function createStory(draft) {
    console.log("this is draft form useCreateStory", draft);
  };
}
