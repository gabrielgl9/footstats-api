import { fastify } from "fastify";
import {
  validatorCompiler,
  serializerCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { routes } from "./routes";
import { corsPlugin } from "./plugins/cors";
import { swaggerPlugin } from "./plugins/swagger";
import { swaggerUiPlugin } from "./plugins/swagger-ui";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(corsPlugin);
app.register(swaggerPlugin);
app.register(swaggerUiPlugin);

app.register(routes);

app
  .listen({ port: 3333 })
  .then(() => {
    console.log("Server is running");
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
