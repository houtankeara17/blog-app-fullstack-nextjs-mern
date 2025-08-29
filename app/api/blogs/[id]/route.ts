import { NextResponse } from "next/server";
import Blog from "@/lib/models/Blog";
import { connectDB } from "@/lib/db";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const blog = await Blog.findById(params.id);
  return NextResponse.json(blog);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const data = await req.json();
  const updated = await Blog.findByIdAndUpdate(params.id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  await Blog.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Blog deleted" });
}
