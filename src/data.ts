import { Post } from "./types/Post";

export const initialPosts: Post[] = [
  {
    id: 1,
    title: "Hành trình học React TypeScript",
    author: "Quang",
    thumbnail: "https://picsum.photos/300/200",
    content: "Bắt đầu với React + TypeScript là một bước tiến lớn giúp code an toàn hơn...",
    category: "Công nghệ",
    date: "2025-10-22",
  },
  {
    id: 2,
    title: "Khám phá ẩm thực Hà Nội",
    author: "Minh Anh",
    thumbnail: "https://picsum.photos/301/200",
    content: "Hà Nội mùa thu không chỉ đẹp mà còn hấp dẫn bởi ẩm thực độc đáo...",
    category: "Ẩm thực",
    date: "2025-10-22",
  },
];
