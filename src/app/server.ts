import { fastify } from 'fastify';
import {
  validatorCompiler,
  serializerCompiler,
  ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { corsPlugin } from './plugins/cors';
import { swaggerPlugin } from './plugins/swagger';
import 'dotenv/config';
import { userRoutes } from './modules/users/user.routes';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(corsPlugin);
app.register(swaggerPlugin);

app.register(userRoutes);

app
  .listen({ port: Number(process.env.APP_PORT) || 3333 })
  .then(() => {
    console.log('Server is running');
  })
  .catch((err) => {
    console.error(err);
  });
