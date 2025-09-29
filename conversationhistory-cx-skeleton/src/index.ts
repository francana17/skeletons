/** Import main dependencies */
import fastify, { FastifyInstance } from 'fastify';
import fastifyCors from '@fastify/cors';
import Enviroments from 'emergya-conversation-history/dist/tools/enviroments';
import ActiveService from 'emergya-conversation-history/dist/v1/tools/validations/active_services';

/** Import default data configuration */
import RootRouteV1 from 'emergya-conversation-history/dist/v1/routes/root';
import ROUTES from './config/routes';

/** Import all Routes */
import CustomConversationHistoryRouteV1 from './v1/routes/conversation-history';
import CustomHealthCheck from './health-check/routes/health-check';
import CustomMemoryStore from './tools/memoryStore';
import { SecretManager } from './tools';

/** Run the server! */
(async (): Promise<void> => {
  try {
    /** Init env params */
    await Enviroments.init(`${__dirname}../../env/.env`);
    if (!ActiveService.isActiveLocalDev()) {
      // Init Secret Manager.
      SecretManager.init();
      // Get Content Env File from Secret Manager Service.
      const contentEnvFile = await SecretManager.accessSecretVersion(process.env.SECRET_ENV_FILE);
      // Save into .env file into temp NodeJS folder this content.
      const pathEnvFile = await SecretManager.createEnvFile(contentEnvFile);
      // Set Config docenv by Secret Manager Env.
      await Enviroments.init(pathEnvFile);
    }

    process.env.EMERGYA_SERVER_ROOT = `${__dirname}`;

    /** Create Fastify App */
    const app: FastifyInstance = fastify({
      logger: { level: 'info' },
    });

    /** Register all routes */
    app.register(fastifyCors, {
      origin: '*',
    });
    app.register(RootRouteV1);
    app.register(CustomConversationHistoryRouteV1, { prefix: ROUTES.v1.conversationHistory });
    if (process.env.EMERGYA_SERVER_APPENGINE_HEALTHCHECK
      && process.env.EMERGYA_SERVER_APPENGINE_HEALTHCHECK === 'true') {
      app.register(CustomHealthCheck, { prefix: ROUTES.app_engine });
    }
    if (process.env.EMERGYA_SERVER_KUBERNETES_HEALTHCHECK
      && process.env.EMERGYA_SERVER_KUBERNETES_HEALTHCHECK === 'true') {
      app.register(CustomHealthCheck, { prefix: ROUTES.k8s });
    }

    // Initialize Memory Store
    CustomMemoryStore.init();

    // You must listen on all IPV4 addresses in Cloud Run
    const address = '0.0.0.0';
    // TODO: Add address const into listener.
    await app.listen({ port: Number(process.env.EMERGYA_SERVER_PORT), host: address }, (err) => {
      if (err) {
        // eslint-disable-next-line no-console
        console.log('Error starting server: ', err);
        process.exit(1);
      } else {
        // eslint-disable-next-line no-console
        console.log(`server listening on ${address} with port ${Number(process.env.EMERGYA_SERVER_PORT)}`);
      }
    });
  } catch (err) {
    console.error(err);
  }
})();
