import { createContext, useContext, useReducer, useMemo } from "react";

const INITIAL_VALUES = { postFeed: [], postStory: [] };

const CreatePostContext = createContext(null);

function postReducer(state, actions) {
  console.log("this is form reducer,...", actions);
  switch (actions.type) {
    case "feedPost/added":
      return console.log(actions);
    case "story/added":
      return console.log(actions);
    default:
      return state;
  }
}

export function CreatePostProvider({ children }) {
  const [state, dispatch] = useReducer(postReducer, INITIAL_VALUES);
  const value = useMemo(() => ({ ...state, dispatch }), [state]);

  return (
    <CreatePostContext.Provider value={value}>
      {children}
    </CreatePostContext.Provider>
  );
}

export function useCreatePost() {
  const context = useContext(CreatePostContext);
  if (!context)
    throw new Error("CreatePostContext must be use inside CreatePostProvider.");
  return context;
}
