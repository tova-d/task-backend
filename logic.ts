import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function joinGame(userId: number, gameId: number) {
  // 1. מציאת המשחק ובדיקה אם הוא קיים ובסטטוס WAITING
  const game = await prisma.game.findUnique({
    where: { id: gameId },
  });

  if (!game) {
    throw new Error("המשחק לא נמצא");
  }

  if (game.status !== 'WAITING') {
    throw new Error("לא ניתן להצטרף: המשחק כבר התחיל או הסתיים");
  }

  // 2. בדיקה אם המשתמש כבר רשום למשחק הזה
  const existingParticipant = await prisma.gameParticipant.findUnique({
    where: {
      userId_gameId: { userId, gameId },
    },
  });

  if (existingParticipant) {
    throw new Error("המשתמש כבר רשום למשחק זה");
  }

  // 3. רישום המשתמש למשחק
  const newParticipant = await prisma.gameParticipant.create({
    data: {
      userId: userId,
      gameId: gameId,
      role: 'PLAYER', // ברירת מחדל כפי שנתבקש
    },
  });

  return newParticipant;
}