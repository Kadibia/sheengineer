import { prisma } from "./db";

export async function calculateMatchScore(menteeId: string, mentorId: string) {
  const mentee = await prisma.menteeProfile.findUnique({ where: { userId: menteeId } });
  const mentor = await prisma.mentorProfile.findUnique({ where: { userId: mentorId } });

  if (!mentee || !mentor) throw new Error("Profile not found");

  let score = 0;
  if (mentee.location === mentor.location) score += 50;
  if (mentee.engineeringField === mentor.engineeringField) score += 50;

  return { mentorId, menteeId, score };
}

export async function createMatch(menteeId: string, mentorId: string) {
  const { score } = await calculateMatchScore(menteeId, mentorId);
  return prisma.match.create({
    data: { menteeId, mentorId, matchScore: score, status: "PENDING" }
  });
}
