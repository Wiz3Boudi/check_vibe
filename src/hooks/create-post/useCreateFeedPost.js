import { usePosts } from "../../contexts/PostsContext";
import { buildPost } from "./buildPost";

export function useCreateFeedPost() {
  const { dispatch } = usePosts();

  // Returns an error message, or null when the post was created.
  return function createFeedPost(draft) {
    if (!draft.mediaItems.length) return "Add at least one photo or video";
    if (!draft.fields.caption.trim()) return "Caption can't be empty";

    dispatch({ type: "feedPost/added", payload: buildPost(draft) });
    return null;
  };
}
