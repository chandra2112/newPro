"use client";

import { usePostContext } from "../context/PostContext";

export default function Pagination() {

  const { state, dispatch } = usePostContext();

  const totalPages = Math.ceil(
    state.posts.length / state.postsPerPage
  );

  return (
    <div className="flex justify-center gap-3 mt-8">

      {Array.from({ length: totalPages }).map((_, index) => {

        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() =>
              dispatch({ type: "SET_PAGE", payload: page })
            }
            className={`w-8 h-8 rounded-full ${
              state.currentPage === page
                ? "bg-gray-300"
                : "bg-gray-100"
            }`}
          >
            {page}
          </button>
        );

      })}

    </div>
  );
}