export default defineEventHandler(event => {
  const message = getQuery(event).message;
  if (typeof message !== 'string' || !message) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a message.' });
  }
  return { message, instance: process.env.FIXTURE_MESSAGE };
});
