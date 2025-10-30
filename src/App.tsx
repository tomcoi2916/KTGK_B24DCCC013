import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import PostDetail from "./pages/PostDetail";
import type { Post } from "./types/Post";

function App() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Bài viết 1 về Công nghệ",
      author: "Nguyen Van A",
      thumbnail: "https://via.placeholder.com/150",
      content: "Nội dung bài viết 1 ...".repeat(10),
      category: "Công nghệ",
      date: new Date().toLocaleDateString(),
    },
    {
      id: 2,
      title: "Bài viết 2 về Du lịch",
      author: "Tran Thi B",
      thumbnail: "https://via.placeholder.com/150",
      content: "Nội dung bài viết 2 ...".repeat(10),
      category: "Du lịch",
      date: new Date().toLocaleDateString(),
    },
    {
      id: 3,
      title: "Bài viết 3 về Ẩm thực",
      author: "Le Van C",
      thumbnail: "https://via.placeholder.com/150",
      content: "Nội dung bài viết 3 ...".repeat(10),
      category: "Ẩm thực",
      date: new Date().toLocaleDateString(),
    },
    {
      id: 4,
      title: "Bài viết 4 về Đời sống",
      author: "Pham Thi D",
      thumbnail: "https://via.placeholder.com/150",
      content: "Nội dung bài viết 4 ...".repeat(10),
      category: "Đời sống",
      date: new Date().toLocaleDateString(),
    },
    {
      id: 5,
      title: "Bài viết 5 khác",
      author: "Hoang Anh",
      thumbnail: "https://via.placeholder.com/150",
      content: "Nội dung bài viết 5 ...".repeat(10),
      category: "Khác",
      date: new Date().toLocaleDateString(),
    },
  ]);

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<PostList posts={posts} onDelete={handleDelete} />}
        />
        <Route
          path="/posts"
          element={<PostList posts={posts} onDelete={handleDelete} />}
        />
        <Route
          path="/posts/create"
          element={
            <PostForm
              posts={posts}
              setPosts={setPosts}
              navigate={navigate}
            />
          }
        />
        <Route
          path="/posts/edit/:id"
          element={
            <PostForm
              posts={posts}
              setPosts={setPosts}
              navigate={navigate}
            />
          }
        />
        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} onDelete={handleDelete} />}
        />
      </Routes>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
