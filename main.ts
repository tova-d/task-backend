import { PrismaClient } from '@prisma/client';
import { joinGame } from './logic';

const prisma = new PrismaClient();

async function main() {
  try {
    // 1. התחברות למסד הנתונים
    await prisma.$connect();
    console.log("Connected to Database");

    // 2. יצירת נתוני דוגמה (משתמש ומשחק)
    const user = await prisma.user.create({ data: {} });
    const game = await prisma.game.create({ data: { status: 'WAITING' } });

    // 3. הרצת הפונקציה שכתבנו
    await joinGame(user.id, game.id);
    
    // 4. הודעת הצלחה כפי שנדרש במשימה
    console.log("Success: User joined game");

  } catch (error: any) {
    console.error("Error:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();