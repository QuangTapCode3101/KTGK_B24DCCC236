import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function PostDetail({ posts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>❌ Không tìm thấy bài viết!</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{post.title}</h2>
      <img src={post.thumbnail} width="50%" />
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <p><b>Thể loại:</b> {post.category}</p>
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}>⬅️ Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>✏️ Chỉnh sửa</button>
    </div>
  );
}
