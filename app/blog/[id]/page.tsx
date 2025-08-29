import DeleteBlogDialog from "@/components/DeleteBlogDialog";

export default async function BlogDetail({ params }: { params: { id: string } }) {
  const res = await fetch(`http://localhost:3000/api/blogs/${params.id}`, { cache: "no-store" });
  const blog = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="text-gray-600">{blog.author}</p>
      <div className="mt-4">{blog.content}</div>
      <div className="mt-6 flex gap-2">
        <a href={`/blog/edit/${blog._id}`} className="bg-blue-600 text-white px-4 py-2 rounded">
          Edit
        </a>
        <DeleteBlogDialog id={blog._id} />
      </div>
    </div>
  );
}
