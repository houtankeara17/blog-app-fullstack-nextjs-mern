import BlogCard from "@/components/BlogCard";
import Link from "next/link";

async function getBlogs() {
  try {
    const res = await fetch("http://localhost:3000/api/blogs", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch blogs");
    return res.json();
  } catch (err) {
    console.error("❌ Error fetching blogs:", err);
    return [];
  }
}

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">📖 Blog App</h1>
      {blogs.length === 0 ? (
        <p className="text-gray-500">No blogs yet. Create one!</p>
      ) : (
        <div className="grid gap-4">
          {blogs.map((blog: any) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
      <Link
  href="/blog/new"
  className="bg-green-600 text-white px-4 py-2 rounded mb-4 inline-block"
>
  + New Blog
</Link>
    </main>
  );
}
