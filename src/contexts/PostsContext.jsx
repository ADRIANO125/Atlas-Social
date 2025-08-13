import React, { createContext, useEffect, useState } from "react";

export const PostsContext = createContext();

export default function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("https://tarmeezacademy.com/api/v1/posts");
      const data = await response.json();
      setPosts(data.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch posts", error);
      setLoading(false);
    }
  };

  const addPost = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const updatePost = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => (post.id === updatedPost.id ? updatedPost : post))
    );
  };

  const deletePost = (postId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
  };

  const updatePostCommentCount = (postId, increment = 1) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? { ...post, comments_count: (post.comments_count || 0) + increment }
          : post
      )
    );
  };

  return (
    <PostsContext.Provider
      value={{
        posts,
        loading,
        fetchPosts,
        addPost,
        updatePost,
        deletePost,
        updatePostCommentCount,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}
