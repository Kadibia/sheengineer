import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const totalUsers = await prisma.user.count();
  const totalMatches = await prisma.match.count();
  const totalSessions = await prisma.session.count();
  const surveys = await prisma.survey.findMany();

  return NextResponse.json({
    users: { total: totalUsers },
    matches: { total: totalMatches },
    sessions: { total: totalSessions },
    surveys: { total: surveys.length }
  });
}
