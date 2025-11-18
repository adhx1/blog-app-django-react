import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../api/axiosInstance";
import PostCard from "../components/PostCard";
import "../styles/profile.css";


const Profile =() =>{
  const {user} =  useContext(AuthContext)
  const [posts, setPosts] = useState([]);

  useEffect(()=>{
    const load = async()=>{
      try {
        console.log("CALLING API FOR USER:", user?.username);
        const res = await axiosInstance.get("posts/?author__username=" + (user?.username || ""));
        
        console.log("API RESPONSE:", res.data);       // 🔥 Debug
        console.log("POSTS:", res.data.results);      // 🔥 Debug

        setPosts(res.data.results || []);

      } catch (error) {
        console.error(error);

      }
    };
        load()


  }, [user]);

  return (
    <div className="profile-container">

      <h2>{user ? `${user.username}'s Profile` : "Profile"}</h2>
      <div className="profile-info">
        {user && <p>Email: {user.email || "—"}</p>}
      </div>

      <h3>Your Posts</h3>
      <div className="posts-grid">
        {posts.map(p => <PostCard key={p.id} post={p} onAction={() => window.location.reload()} />)}
      </div>
    </div>
  );
};

export default Profile;
