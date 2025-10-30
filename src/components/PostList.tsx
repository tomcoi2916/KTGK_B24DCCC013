import type { Post } from "../types/Post";
import PostCard from "./PostCard";
import { useState } from "react";
import { Link } from "react-router-dom";


interface PostListProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostList({ posts, onDelete }: PostListProps) {
  const [filter, setFilter] = useState("");

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Danh sách bài viết ({filteredPosts.length})</h2>
      <Link to="/posts/create">
        <button>Viết bài mới</button>
      </Link>
      <input
        type="text"
        placeholder="Filter theo tiêu đề"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
