import { fastifySwaggerUi } from "@fastify/swagger-ui";

export async function swaggerUiPlugin(app: any) {
  await app.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });
}
