import { useState } from "react";
import PostList from "../components/PostList";
import { initialPosts } from "../data";

export default function Home() {
  const [posts, setPosts] = useState(initialPosts);

  const handleDelete = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>Danh sách bài viết ({posts.length})</h2>
      <PostList posts={posts} onDelete={handleDelete} />
    </div>
  );
}
