import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function EditPost({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  const [form, setForm] = useState(post || {
    title: "", author: "", thumbnail: "", content: "", category: "Khác", date: ""
  });

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPosts(posts.map(p => p.id === post.id ? form : p));
    alert("✅ Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <h2>Chỉnh sửa bài viết</h2>
      <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
      <input value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })} />
      <textarea rows={10} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
      <button type="submit">💾 Lưu thay đổi</button>
    </form>
  );
}
