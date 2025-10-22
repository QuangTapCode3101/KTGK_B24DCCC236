import React, { useState } from "react";
import "../styles/postForm.css";

export default function PostForm({ onSubmit, initialData }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, author, thumbnail, content, category });
  };

  return (
    <div className="post-form-container">
      <h2>✍️ Viết bài mới</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tiêu đề</label>
          <input
            type="text"
            placeholder="Nhập tiêu đề..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Tác giả</label>
          <input
            type="text"
            placeholder="Nhập tên tác giả..."
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Link ảnh thumbnail</label>
          <input
            type="text"
            placeholder="Dán link ảnh..."
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Nội dung bài viết</label>
          <textarea
            placeholder="Nhập nội dung..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Thể loại</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">-- Chọn thể loại --</option>
            <option value="Công nghệ">Công nghệ</option>
            <option value="Đời sống">Đời sống</option>
            <option value="Thể thao">Thể thao</option>
            <option value="Giải trí">Giải trí</option>
          </select>
        </div>

        <button type="submit">Đăng bài</button>
      </form>
    </div>
  );
}
