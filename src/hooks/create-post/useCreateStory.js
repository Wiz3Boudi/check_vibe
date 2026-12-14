import { usePosts } from "../../contexts/PostsContext";
import { buildPost } from "./buildPost";

const STORY_LIFETIME_MS = 24 * 60 * 60 * 1000;

export function useCreateStory() {
  const { dispatch } = usePosts();

  // Returns an error message, or null when the story was created.
  // A caption is optional for stories.
  return function createStory(draft) {
    if (!draft.mediaItems.length) return "Add at least one photo or video";

    const post = buildPost(draft);
    dispatch({
      type: "story/added",
      payload: { ...post, expiresAt: post.createdAt + STORY_LIFETIME_MS },
    });
    return null;
  };
}
