import { PrismaClient } from '@prisma/client';

const database = new PrismaClient();

export const handler = async () => {
  await database.fixtureRecord.findFirst({ select: { id: true } });
  return { statusCode: 200, body: 'ok' };
};
