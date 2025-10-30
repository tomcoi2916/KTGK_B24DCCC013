import type { Post } from "../types/Post";
import { Link } from "react-router-dom";

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: PostCardProps) {
  return (
    <div style={{ border: "1px solid black", margin: "5px", padding: "5px" }}>
      <img src={post.thumbnail} alt={post.title} width={150} />
      <h3>{post.title}</h3>
      <p>Tác giả: {post.author}</p>
      <p>Ngày đăng: {post.date}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <Link to={`/posts/${post.id}`}>
        <button>Đọc thêm</button>
      </Link>
      <button onClick={() => onDelete(post.id)}>Xóa</button>
    </div>
  );
}
