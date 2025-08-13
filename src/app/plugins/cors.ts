import { fastifyCors } from "@fastify/cors";

export async function corsPlugin(app: any) {
  await app.register(fastifyCors, { origin: "*" });
}
