"use client";

import { usePostContext } from "../context/PostContext";
import Card from "./Card";

export default function CardGrid() {

  const { state } = usePostContext();

  const start =
    (state.currentPage - 1) * state.postsPerPage;

  const visiblePosts =
    state.posts.slice(start, start + state.postsPerPage);

  return (
    <div className="grid grid-cols-3 gap-6">
      {visiblePosts.map(post => (
        <Card key={post.id} post={post} />
      ))}
    </div>
  );
}