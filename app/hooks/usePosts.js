"use client";

import { useEffect } from "react";
import { usePostContext } from "../context/PostContext";

export default function usePosts() {
  const { dispatch } = usePostContext();

  useEffect(() => {

    async function fetchPosts() {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      const data = await res.json();

      dispatch({
        type: "SET_POSTS",
        payload: data
      });
    }

    fetchPosts();

  }, []);
}