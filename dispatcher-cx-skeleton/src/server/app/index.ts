/** Import main dependencies */
import fastify, { FastifyInstance } from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyWebsocket from '@fastify/websocket';
import Environments from 'emergya-dispatcher-cx/dist/tools/environments';
import ActiveService from 'emergya-dispatcher-cx/dist/v1/tools/validations/active-service';

/** Import default data configuration */
import RootRouteV1 from 'emergya-dispatcher-cx/dist/v1/routes/root';
import ROUTES from '../config/routes';

/** Import all Routes */
import CustomDispatcherRouteV1 from './v1/routes/dispatcher';
import CustomHealthCheck from './lib/health-check/routes/health-check';

/** Import all Tools */
import CustomMemoryStore from './lib/tools/memoryStore';
import { SecretManager } from './lib/tools';

/**
 * @description Create Fastify App.
 *
 * @author Estefania Barrera | estefaniabarrera
 */

class App {
  static async run(
    addr: string,
    port: number,
  ): Promise<void> {
    try {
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

      /** Create Fastify App */
      const app: FastifyInstance = fastify({});

      if (process.env.EMERGYA_SERVER_WEBSOCKET_ENABLED
        && process.env.EMERGYA_SERVER_WEBSOCKET_ENABLED === 'true') {
        app.register(fastifyWebsocket, {
          errorHandler: (error, conn, request) => {
            // Do stuff
            console.error('Error on request: ', request);
            conn.destroy(error)
          },
          options: {
            maxPayload: Number(process.env.EMERGYA_SERVER_WEBSOCKET_MAXPAYLOAD || 1) * 1024 * 1024,
          },
        })
      }

      /** Register all routes */
      app.register(fastifyCors, {
        origin: '*',
      });
      app.register(RootRouteV1);
      app.register(CustomDispatcherRouteV1, { prefix: ROUTES.v1.dispatcher });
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
      // TODO: Add address const into listener.
      await app.listen({ port, host: addr }, (err) => {
        if (err) {
          // eslint-disable-next-line no-console
          console.log('Error starting server: ', err);
          process.exit(1);
        } else {
          // eslint-disable-next-line no-console
          console.log(`server listening on ${addr} with port ${port}`);
        }
      });
    } catch (err) {
      console.error(err);
    }
  }
}

export default App;
