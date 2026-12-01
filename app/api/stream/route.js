export function GET() {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode('first\n'));
      await new Promise(resolve => setTimeout(resolve, 1200));
      controller.enqueue(encoder.encode('second\n'));
      controller.close();
    },
  });
  return new Response(body, { headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store, no-transform' } });
}
