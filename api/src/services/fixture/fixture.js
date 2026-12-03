import { PrismaClient } from '@prisma/client';

const database = new PrismaClient();
const where = { id: 1 };

export const fixtureMessage = async () => (await database.fixtureRecord.findUnique({ where })).message;
export const setFixtureMessage = async ({ message }) => (await database.fixtureRecord.upsert({
  where, create: { id: 1, message }, update: { message },
})).message;
