import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";

export function useCreateFeedPost() {
  const { dispatch } = useCreatePost();

  return function createPostFeed(draft) {
    console.log("this is draft form useCreateFeedPost", draft);
  };
}
