import React, { useEffect, useState } from "react";
import { fetchPosts } from "../api";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts().then((data) => {
      setPosts(data.slice(0, 5)); // take only first 5 posts
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Loading posts...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-green-700 mb-4">🌾 Latest Updates</h2>
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white shadow-md rounded-lg border hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg text-gray-800">{post.title}</h3>
            <p className="text-gray-600">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
