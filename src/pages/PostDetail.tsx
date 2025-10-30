import { useParams, useNavigate, Link } from "react-router-dom";
import type { Post } from "../types/Post";

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostDetail({ posts, onDelete }: PostDetailProps) {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === Number(id));
  const navigate = useNavigate();

  if (!post) return <p>Bài viết không tồn tại</p>;

  const handleDelete = () => {
    onDelete(post.id);
    navigate("/");
  };

  return (
    <div>
      <h2>{post.title}</h2>
      <p>Tác giả: {post.author}</p>
      <p>Ngày đăng: {post.date}</p>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.content}</p>
      <p>Category: {post.category}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
      <Link to={`/posts/edit/${post.id}`}>
        <button>Chỉnh sửa</button>
      </Link>
      <button onClick={handleDelete}>Xóa bài viết</button>
    </div>
  );
}
