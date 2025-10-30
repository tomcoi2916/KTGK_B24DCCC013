// src/components/PostForm.tsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import type { Post } from "../types/Post";

interface PostFormProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  navigate: (path: string) => void;
}

export default function PostForm({ posts, setPosts, navigate }: PostFormProps) {
  const { id } = useParams<{ id: string }>();
  const editingPost = posts.find((p) => p.id === Number(id));

  const [title, setTitle] = useState(editingPost?.title || "");
  const [author, setAuthor] = useState(editingPost?.author || "");
  const [thumbnail, setThumbnail] = useState(editingPost?.thumbnail || "");
  const [content, setContent] = useState(editingPost?.content || "");
  const [category, setCategory] = useState(editingPost?.category || "Công nghệ");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setAuthor(editingPost.author);
      setThumbnail(editingPost.thumbnail);
      setContent(editingPost.content);
      setCategory(editingPost.category);
    }
  }, [editingPost]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tác giả ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung ít nhất 50 ký tự");

    if (editingPost) {
      setPosts(
        posts.map((p) =>
          p.id === editingPost.id
            ? { ...p, title, author, thumbnail, content, category }
            : p
        )
      );
      alert("Cập nhật thành công!");
      navigate(`/posts/${editingPost.id}`);
    } else {
      const newPost: Post = {
        id: posts.length ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
        title,
        author,
        thumbnail,
        content,
        category,
        date: new Date().toLocaleDateString(),
      };
      setPosts([...posts, newPost]);
      alert("Đăng bài thành công!");
      navigate("/");
    }
  };

  const handleCancel = () => {
    if (editingPost) navigate(`/posts/${editingPost.id}`);
    else navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingPost ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <div>
        <label>Tiêu đề:</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label>Tác giả:</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
      </div>
      <div>
        <label>Thumbnail URL:</label>
        <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
      </div>
      <div>
        <label>Nội dung:</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
        />
      </div>
      <div>
        <label>Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Công nghệ">Công nghệ</option>
          <option value="Du lịch">Du lịch</option>
          <option value="Ẩm thực">Ẩm thực</option>
          <option value="Đời sống">Đời sống</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <button type="submit">{editingPost ? "Cập nhật" : "Đăng bài"}</button>
      <button type="button" onClick={handleCancel}>
        Hủy
      </button>
    </form>
  );
}
