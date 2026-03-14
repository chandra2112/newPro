"use client";

import { useEffect, useState } from "react";
import { PostProvider } from "../app/context/PostContext";
import usePosts from "../app/hooks/usePosts";
import CardGrid from "../app/components/CardGrid";
import Pagination from "../app/components/Pagination";
import Loader from "./components/Loader";

function Content() {

  usePosts();

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);

  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto p-10">

      <CardGrid />

      <Pagination />

    </div>
  );
}

export default function Page() {
  return (
    <PostProvider>
      <Content />
    </PostProvider>
  );
}