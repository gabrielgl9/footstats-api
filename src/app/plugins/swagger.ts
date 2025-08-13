import { fastifySwagger } from "@fastify/swagger";
import { jsonSchemaTransform } from "fastify-type-provider-zod";

export async function swaggerPlugin(app: any) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Footstats API",
        description: "API documentation",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });
}
