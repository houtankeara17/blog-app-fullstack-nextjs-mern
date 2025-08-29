"use client";

import BlogForm from "@/components/BlogForm";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditBlog() {
  const router = useRouter();
  const params = useParams();
  const [blog, setBlog] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/blogs/${params.id}`)
      .then((res) => res.json())
      .then(setBlog);
  }, [params.id]);

  const handleUpdate = async (data: any) => {
    await fetch(`/api/blogs/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    router.push(`/blog/${params.id}`);
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Blog</h1>
      <BlogForm initialData={blog} onSubmit={handleUpdate} />
    </div>
  );
}
