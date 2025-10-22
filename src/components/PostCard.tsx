import { Link } from "react-router-dom";
import { Post } from "../types/Post";
import "../styles/postCard.css";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  return (
    <div className="post-card">
      <img src={post.thumbnail} alt={post.title} />
      <h3>{post.title}</h3>
      <p className="author">Tác giả: {post.author}</p>
      <p className="description">{post.content.slice(0, 100)}...</p>
      <div className="actions">
        <Link to={`/posts/${post.id}`}>📖 Xem chi tiết</Link>
        <button onClick={() => onDelete(post.id)}>🗑 Xóa</button>
      </div>
    </div>
  );
}
