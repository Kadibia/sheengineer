import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { matchId, date, duration, notes } = body;

  const sessionLog = await prisma.session.create({
    data: {
      matchId,
      userId: (session.user as any).id,
      date: new Date(date),
      duration: parseInt(duration),
      notes
    }
  });

  return NextResponse.json({ session: sessionLog });
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sessions = await prisma.session.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { date: "desc" }
  });

  return NextResponse.json({ sessions });
}
