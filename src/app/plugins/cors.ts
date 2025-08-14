import { fastifyCors } from '@fastify/cors';
import { FastifyTypedInstance } from '../../core/types/fastify-instance';

export async function corsPlugin(app: FastifyTypedInstance) {
  await app.register(fastifyCors, { origin: '*' });
}
