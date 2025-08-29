"use client";

import { useState } from "react";

interface BlogFormProps {
  initialData?: { title: string; content: string; author: string };
  onSubmit: (data: { title: string; content: string; author: string }) => void;
}

export default function BlogForm({ initialData, onSubmit }: BlogFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [author, setAuthor] = useState(initialData?.author || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, content, author });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg shadow">
      <div>
        <label className="block mb-1 font-medium">Title</label>
        <input placeholder="Blog Title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Content</label>
        <textarea placeholder="Write your blog content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border rounded p-2 h-40"
          required
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Author</label>
        <input placeholder="Author Name"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        {initialData ? "Update Blog" : "Create Blog"}
      </button>
    </form>
  );
}
