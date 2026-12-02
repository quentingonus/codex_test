import type { InferSchema } from 'xmcp';
import { z } from 'zod';

export const schema = { message: z.string().trim().min(1).max(200) };
export const metadata = {
  name: 'echo',
  description: 'Echo a message for the DeployNest fixture.',
  annotations: { readOnlyHint: true, destructiveHint: false },
};

export default function echo({ message }: InferSchema<typeof schema>) {
  return message;
}
