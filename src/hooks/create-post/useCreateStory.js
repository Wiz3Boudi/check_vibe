import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";

const STORY_LIFETIME_MS = 24 * 60 * 60 * 1000;

export function useCreateStory() {
  const { dispatch } = useCreatePost();

  return function createStory(draft) {
    if (!draft.mediaItem?.length) return "Add at least one photo or a video.";
    const post = buildPost(draft);
    post.expiresAt = post.createdAt + STORY_LIFETIME_MS;
    dispatch({ type: "story/added", payload: post });
  };
}
