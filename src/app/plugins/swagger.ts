import { fastifySwagger } from '@fastify/swagger';
import { fastifySwaggerUi } from '@fastify/swagger-ui';
import { jsonSchemaTransform } from 'fastify-type-provider-zod';
import { FastifyTypedInstance } from '../../core/types/fastify-instance';

export async function swaggerPlugin(app: FastifyTypedInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Footstats API',
        description: 'API documentation',
        version: '1.0.0',
      },
    },
    transform: jsonSchemaTransform,
  });

  await app.register(fastifySwaggerUi, {
    routePrefix: '/docs',
  });
}
