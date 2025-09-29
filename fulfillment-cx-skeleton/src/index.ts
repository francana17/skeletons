/** Import main dependencies */
import fastify, { FastifyInstance } from 'fastify';
import fastifyCors from '@fastify/cors';
import Environments from 'emergya-fulfillment-cx/dist/tools/enviroments';
import IntentsHandler from 'emergya-fulfillment-cx/dist/tools/intentsHandler';
import ActiveService from 'emergya-fulfillment-cx/dist/v1/tools/validations/active-service';

/** Import default data configuration */
import RootRouteV1 from 'emergya-fulfillment-cx/dist/v1/routes/root';
import ROUTES from './config/routes';

/** Import all Routes */
import CustomFulfillmentRouteV1 from './v1/routes/fulfillment';
import CustomMemoryStore from './tools/memoryStore';
import CustomHealthCheck from './health-check/routes/health-check';
import { SecretManager } from './tools';

/**
 * @description Create Fastify App.
 *
 * @author Estefania Barrera | estefaniabarrera
 */

/** Run the server! */
(async (): Promise<void> => {
  try {
    /** Init env params */
    await Environments.init(`${__dirname}../../env/.env`);
    if (!ActiveService.isActiveLocalDev()) {
      // Init Secret Manager.
      SecretManager.init();
      // Get Content Env File from Secret Manager Service.
      const contentEnvFile = await SecretManager.accessSecretVersion(process.env.SECRET_ENV_FILE);
      // Save into .env file into temp NodeJS folder this content.
      const pathEnvFile = await SecretManager.createEnvFile(contentEnvFile);
      // Set Config docenv by Secret Manager Env.
      await Environments.init(pathEnvFile);
    }
    Environments.setVar('EMERGYA_SERVER_ROOT', `${__dirname}`);

    /** Create Fastify App */
    const app: FastifyInstance = fastify({
      logger: { level: 'info' },
    });

    /** Register all routes */
    app.register(fastifyCors, {
      origin: '*',
    });
    app.register(RootRouteV1);

    app.register(CustomFulfillmentRouteV1, { prefix: ROUTES.v1.fulfillment });

    if (
      process.env.EMERGYA_SERVER_KUBERNETES_HEALTHCHECK
      && process.env.EMERGYA_SERVER_KUBERNETES_HEALTHCHECK === 'true'
    ) {
      app.register(CustomHealthCheck, { prefix: ROUTES.k8s });
    }
    await IntentsHandler.init();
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
