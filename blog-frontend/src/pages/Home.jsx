import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import PostCard from "../components/PostCard";
import "../styles/home.css";
import Navbar from "../components/Navbar";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const fetchPosts = async () => {
    try {
      const res = await axiosInstance.get("posts/");
      setPosts(res.data.results); // ✅ extract array
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  return (
 <div className="home-container">
      <h2>All Posts</h2>
      <div className="posts-grid">
        {posts.map((p) => <PostCard key={p.id} post={p} onAction={fetchPosts} />)}
      </div>
    </div>
  );
};

export default Home;
