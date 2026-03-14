"use client";

import { createContext, useContext, useReducer } from "react";

const PostContext = createContext();

const initialState = {
  posts: [],
  currentPage: 1,
  postsPerPage: 6
};

function reducer(state, action) {
  switch (action.type) {

    case "SET_POSTS":
      return { ...state, posts: action.payload };

    case "DELETE_POST":
      return {
        ...state,
        posts: state.posts.filter(post => post.id !== action.payload)
      };

    case "SET_PAGE":
      return { ...state, currentPage: action.payload };

    default:
      return state;
  }
}

export function PostProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <PostContext.Provider value={{ state, dispatch }}>
      {children}
    </PostContext.Provider>
  );
}

export const usePostContext = () => useContext(PostContext);