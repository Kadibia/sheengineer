import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const user = await prisma.user.create({
    data: { name: body.name, email: body.email, role: body.role }
  });
  return NextResponse.json({ user });
}
