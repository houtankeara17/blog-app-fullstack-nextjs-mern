import { NextResponse } from "next/server";
import Blog from "@/lib/models/Blog";
import { connectDB } from "@/lib/db";

export async function GET() {
  await connectDB();
  const blogs = await Blog.find();
  return NextResponse.json(blogs);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const newBlog = await Blog.create(data);
  return NextResponse.json(newBlog, { status: 201 });
}
