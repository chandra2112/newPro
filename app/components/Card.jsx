"use client";

import { X } from "lucide-react";
import { usePostContext } from "../context/PostContext";

export default function Card({ post }) {

  const { dispatch } = usePostContext();

  return (
    <div className="bg-white shadow rounded-lg p-4 relative">

      <button
        onClick={() =>
          dispatch({ type: "DELETE_POST", payload: post.id })
        }
        className="absolute right-3 top-3 text-red-500"
      >
        <X size={18} />
      </button>

      <h2 className="font-bold text-lg mb-2 line-clamp-2">
        {post.title}
      </h2>

      <p className="text-gray-600 text-sm line-clamp-3">
        {post.body}
      </p>

      <p className="text-gray-400 text-xs mt-4">
        Mon, 21 Dec 2020 14:57 GMT
      </p>

      <img
        src={`https://picsum.photos/300/200?random=${post.id}`}
        className="rounded mt-3"
      />
    </div>
  );
}