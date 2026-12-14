import { createContext, useContext, useMemo, useReducer } from "react";

const PostsContext = createContext(null);

const initialState = { feedPosts: [], stories: [] };

function postsReducer(state, action) {
  console.log(state);
  switch (action.type) {
    case "feedPost/added":
      return { ...state, feedPosts: [action.payload, ...state.feedPosts] };
    case "story/added":
      return { ...state, stories: [action.payload, ...state.stories] };
    default:
      return state;
  }
}

export function PostsProvider({ children }) {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const value = useMemo(() => ({ ...state, dispatch }), [state]);
  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) throw new Error("usePosts must be used inside <PostsProvider>");
  return context;
}
