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
  const { surveyType, responses } = body;

  const survey = await prisma.survey.create({
    data: {
      userId: (session.user as any).id,
      surveyType,
      responses
    }
  });

  return NextResponse.json({ survey });
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const surveys = await prisma.survey.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { completedAt: "desc" }
  });

  return NextResponse.json({ surveys });
}
