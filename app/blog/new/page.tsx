"use client";

import BlogForm from "@/components/BlogForm";
import { useRouter } from "next/navigation";

export default function NewBlog() {
  const router = useRouter();

  const handleCreate = async (data: any) => {
    await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    router.push("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Create Blog</h1>
      <BlogForm onSubmit={handleCreate} />
    </div>
  );
}
