import { Post } from "../types/Post";
import PostCard from "./PostCard";
import "../styles/postList.css";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostList({ posts, onDelete }: Props) {
  return (
    <div className="post-list">
      {posts.map(post => (
        <PostCard key={post.id} post={post} onDelete={onDelete} />
      ))}
    </div>
  );
}
