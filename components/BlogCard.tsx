import Link from "next/link";

export default function BlogCard({ blog }: { blog: any }) {
  return (
    <div className="border p-4 rounded-lg shadow">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-600">{blog.content.slice(0, 100)}...</p>
      <Link href={`/blog/${blog._id}`} className="text-blue-600 mt-2 block">
        Read More →
      </Link>
    </div>
  );
}
